import userModel from "../models/user.model.js";
import bcrypt, { genSalt } from "bcrypt";
import jwt from "jsonwebtoken";
import asyncWrapper from "../middleware/asyncWrapper.middleware.js";
import sendEmail from "../utils/sendEmail.js";
import crypto from "crypto";

// register user
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.json({ success: false, message: "Missing details" });
    }

    const salt = await genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const userData = { name, email, password: hashedPassword };
    const newUser = new userModel(userData);
    const user = await newUser.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({ success: true, user, token });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
//login user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({ success: false, message: "Missing password or email" });
    }
    const user = await userModel.findOne({ email });
    const isMatch = await bcrypt.compare(password, user.password);
    if (isMatch) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
      res.json({ success: true, token });
    }
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
// update user
const updateUser = async (req, res) => {
  try {
    const { userId, name, address } = req.body;
    if (!name || !address) {
      res.json({ success: false, message: "Missing some details" });
    }
    const updateData = await userModel.findByIdAndUpdate(userId, {
      name,
      address,
    });

    res.json({
      success: true,
      message: "Successfully updated your data",
      updateData,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
// get profile
const getProfile = async (req, res) => {
  try {
    // req.user is already set by isAuthenticatedUser middleware
    const userData = await userModel.findById(req.user._id).select("-password");

    if (!userData) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.json({
      success: true,
      user: userData,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
// upload avatar
const uploadAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    }

    const user = req.user;
    user.avatar = `/uploads/${req.file.filename}`;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Avatar uploaded successfully",
      user,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
};
// logout user
const logoutUser = asyncWrapper(async (req, res) => {
  res.cookie("token", null, {
    expires: new Date(Date.now()),
    httpOnly: true,
  });

  res.status(200).json({ success: true, message: "user logout successfully" });
});
// delete user
const deleteUser = async (req, res) => {
  try {
    const { userId } = req.body;
    const userData = await userModel.findByIdAndDelete(userId);
    if (!userData) {
      return res.json({ success: false, message: "User not found" });
    }

    res.json({ success: true, message: "user are successfully deleted." });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
// forgot password
const forgotPassword = asyncWrapper(async (req, res) => {
  const { email } = req.body;
  const user = await userModel.findOne({ email });
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }
  //reset token
  const resetToken = crypto.randomBytes(32).toString("hex");
  const resetTokenHash = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  user.resetPasswordToken = resetTokenHash;
  user.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

  await user.save({ validateBeforeSave: false });

  const resetUrl = `${req.protocol}://${req.get(
    "host"
  )}/api/v1/auth/reset-password/${resetToken}`;
  const message = `You requested a password reset.\n\n Please Click the link to reset your password: \n\n ${resetUrl}`;

  try {
    await sendEmail({
      email: user.email,
      subject: "Password reset request",
      message,
    });
    res
      .status(200)
      .json({ success: true, message: `Email sent to your gmail` });
  } catch (error) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save({ validateBeforeSave: false });
    return res.status(500).json({ success: false, message: error.message });
  }
});
// reset resetPassword
const resetPassword = asyncWrapper(async (req, res) => {
  const resetTokenHash = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");

  const user = await userModel.findOne({
    resetPasswordToken: resetTokenHash,
    resetPasswordExpire: { $gt: Date.now() },
  });
  if (!user) {
    return res.status(400).json({
      success: false,
      message: "Invalid or expired password reset token",
    });
  }

  const { password } = req.body;
  if (!password) {
    return res
      .status(400)
      .json({ success: false, message: "password is required" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  user.password = hashedPassword;

  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;

  await user.save();

  res
    .status(200)
    .json({ success: true, message: "Password reset successful, log in " });
});
// pagination and search
const getAllUsers = asyncWrapper(async (req, res) => {
   const { page = 1, limit = 10, search = "" } = req.query;
   const searchCondition = {
    $or:[
      {name: {$regex: search, $options: "i"}},
      {email:{$regex: search, $options: "i"}}
    ],
   };

   const skip = (page - 1) * limit;

   const users = await userModel
   .find(search ? searchCondition : {})
   .select("-password")
   .skip(skip)
   .limit(Number(limit))
   .sort({createdAt: -1});

   const totalUsers = await userModel.countDocuments(search ? searchCondition : {});

   res.status(200).json({
    success: true,
    totalUsers,
    totalPages: Math.ceil(totalUsers / limit),
    currentPage: Number(page),
    users
   })
})

export {
  registerUser,
  loginUser,
  updateUser,
  getProfile,
  deleteUser,
  uploadAvatar,
  logoutUser,
  forgotPassword,
  resetPassword,
  getAllUsers
};

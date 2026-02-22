import mongoose from "mongoose";

const userSchema = await mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    address: { type: String, default: "" },
    avatar: { type: String, default: "" },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
  },

  { timestamps: true }
);

const userModel = await mongoose.model("userModel", userSchema);
export default userModel;

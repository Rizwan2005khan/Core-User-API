import express from "express"
import { 
  deleteUser, 
  forgotPassword, 
  getAllUsers, 
  getProfile, 
  loginUser, 
  logoutUser, 
  registerUser, 
  resetPassword, 
  updateUser, 
  uploadAvatar 
} from "../controllers/user.controller.js";
import { isAuthenticatedUser } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";


const userRouter = express.Router()

userRouter.post("/register", registerUser)
userRouter.post("/login", loginUser)
userRouter.post("/logout", logoutUser)
userRouter.post("/update", updateUser)
userRouter.get("/get-profile",isAuthenticatedUser, getProfile)
userRouter.delete("/delete-user", deleteUser)
userRouter.post(
  "/upload-avatar",
  isAuthenticatedUser,
  upload.single("avatar"),
  uploadAvatar
);
userRouter.get("/all", getAllUsers)
userRouter.post("/forgot-password", forgotPassword)
userRouter.put("/reset-password/:token", resetPassword)


export default userRouter;
import asyncWrapper from "./asyncWrapper.middleware.js";
import errorHandler from "../utils/errorHandler.js";
import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";

const isAuthenticatedUser = asyncWrapper(async (req, res, next) => {
  const token =
    req.cookies.token ||
    (req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
      ? req.headers.authorization.split(" ")[1]
      : null);
  if (!token) {
    return next(new errorHandler(401, "Please login"));
  }
  let decodedToken;
  try {
    decodedToken = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return next(new errorHandler(401, "Invalid or expired token"));
  }

  const user = await userModel
    .findById(decodedToken.id || decodedToken._id)
    .select("+password");
  if (!user) {
    return next(new errorHandler(404, "User not found"));
  }
  req.user = user;
  next();
});

export { isAuthenticatedUser };

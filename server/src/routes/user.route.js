import { Router } from "express";
import {
  checkAuth,
  createUser,
  loginUser,
  logout,
  uploadAvatar,
} from "../controllers/user.controller.js";
import { verifyAuth } from "../middlewares/verifyAuth.js";
import { upload } from "../lib/multer.js";
const userRoute = Router();

userRoute.post("/register", createUser);
userRoute.post("/login", loginUser);
userRoute.get("/checkAuth", verifyAuth, checkAuth);
userRoute.post(
  "/avatar/upload",
  verifyAuth,
  upload.single("avatar"),
  uploadAvatar
);
userRoute.get("/logout", logout);

export default userRoute;

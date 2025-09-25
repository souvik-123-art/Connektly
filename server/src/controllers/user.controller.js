import bcrypt from "bcrypt";
import dotenv from 'dotenv'
dotenv.config()
import { UserModel } from "../models/user.model.js";
import { gentoken } from "../utils/gentoken.js";
import { v2 as cloudinary } from "cloudinary";
import { imagePublicId } from "../utils/imagePublicId.js";
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
export const createUser = async (req, res, next) => {
  const { name, email, password } = req.body;
  try {
    if (!name || !email || !password)
      return res
        .status(400)
        .json({ message: "Fill all the fields", error: true });
    const userExist = await UserModel.findOne({ email });
    if (userExist)
      return res
        .status(400)
        .json({ message: "user already exists", error: true });

    const hashedPass = await bcrypt.hash(password, 10);
    const user = new UserModel({
      email,
      name,
      password: hashedPass,
      posts: [],
    });
    await user.save();

    gentoken(user._id, res);
    return res.status(200).json({
      error: false,
      message: "user created successfully",
      user: user,
    });
  } catch (error) {
    next(error);
  }
};
export const loginUser = async (req, res, next) => {
  const { email, password } = req.body;
  try {
    if (!email || !password)
      return res
        .status(400)
        .json({ message: "Fill all the fields", error: true });
    const user = await UserModel.findOne({ email });
    if (!user)
      return res
        .status(400)
        .json({ message: "Invalid Credentials", error: true });
    const verifyPass = bcrypt.compare(password, user.password);
    if (!verifyPass)
      return res
        .status(400)
        .json({ message: "Invalid Credentials", error: true });
    gentoken(user._id, res);
    return res.status(200).json({
      error: false,
      message: "user created successfully",
      user: user,
    });
  } catch (error) {
    next(error);
  }
};
export const uploadAvatar = async (req, res, next) => {
  const file = req.file;
  const userId = req.user._id;
  try {
    const user = await UserModel.findById(userId);
    if (!user)
      return res.status(400).json({ message: "user not found", error: true });

    if (user.avatar && user.avatar !== "") {
      const publicId = imagePublicId(user.avatar);
      await cloudinary.uploader.destroy(publicId);
    }
    if (!file)
      return res
        .status(400)
        .json({ message: "please select your avatar", error: true });

    let imgurl;
    const stream = cloudinary.uploader.upload_stream(
      { folder: "BlogApp/Avatars" },
      (error, result) => {
        if (error)
          return res
            .status(400)
            .json({ message: "upload failed", error: true });

        imgurl = result.secure_url;
        user.avatar = imgurl;
        user.save();
        return res.status(200).json({
          error: false,
          message: "avatar uploaded",
          user: user,
        });
      }
    );
    stream.end(file.buffer);
  } catch (error) {
    next(error);
  }
};

export const checkAuth = async (req, res, next) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(400).json({
        error: true,
        message: "user not found",
      });
    }
    return res.status(200).json({
      user,
      error: false,
    });
  } catch (error) {
    next(error);
  }
};
export const logout = async (req, res, next) => {
  try {
    res.cookie("token", "", { maxAge: 0 });
    return res.status(200).json({
      message: "logout successful",
      error: false,
    });
  } catch (error) {
    next(error);
  }
};

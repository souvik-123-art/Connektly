import jwt from "jsonwebtoken";
import { UserModel } from "../models/user.model.js";

export const verifyAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token)
      return res
        .status(400)
        .json({ message: "Token Not Provided", error: true });

    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    if (!decoded)
      return res.status(400).json({ message: "Invalid Token", error: true });

    const user = await UserModel.findById(decoded.userId).select("-password");

    req.user = user;
    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      error: true,
      message: "Internal Server Error, JWT Issue",
    });
  }
};

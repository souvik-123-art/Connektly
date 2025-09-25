import { Router } from "express";
import {
  createPost,
  deleteLike,
  deletePost,
  getPosts,
  likePost,
  updatePost,
} from "../controllers/post.controller.js";
import { verifyAuth } from "../middlewares/verifyAuth.js";
import { upload } from "../lib/multer.js";
const postRoute = Router();

postRoute.post("/create", verifyAuth, upload.single("image"), createPost);
postRoute.put("/update", verifyAuth, updatePost);
postRoute.delete("/delete", verifyAuth, deletePost);
postRoute.get("/getPosts", verifyAuth, getPosts);
postRoute.post("/addLike", verifyAuth, likePost);
postRoute.post("/removeLike", verifyAuth, deleteLike);

export default postRoute;

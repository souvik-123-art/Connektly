import { UserModel } from "../models/user.model.js";
import { PostModel } from "../models/post.model.js";
import { v2 as cloudinary } from "cloudinary";
import { imagePublicId } from "../utils/imagePublicId.js";
export const createPost = async (req, res, next) => {
  const { post } = req.body;
  const file = req.file;
  const user = req.user;
  try {
    if (!user)
      return res
        .status(400)
        .json({ message: "please login first", error: true });
    if (!post)
      return res
        .status(400)
        .json({ message: "please write something", error: true });

    if (file) {
      const imageRes = () => {
        return new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "BlogApp/PostImages" },
            (err, result) => {
              if (result) resolve(result);
              else reject(err);
            }
          );
          stream.end(file.buffer);
        });
      };

      const res = await imageRes();

      const newPost = new PostModel({
        post,
        image: res.secure_url,
        postUser: user._id,
      });
      await newPost.save();
    }
    const newPost = new PostModel({
      post,
      postUser: user._id,
    });
    await newPost.save();

    const postuser = await UserModel.findById(user._id);

    postuser.posts.push(post._id);

    await postuser.save();

    return res.status(200).json({
      error: false,
      message: "post successfull",
    });
  } catch (error) {
    next(error);
  }
};
export const getPosts = async (req, res, next) => {
  const user = req.user;
  try {
    if (!user)
      return res
        .status(400)
        .json({ message: "please login first", error: true });
    const posts = await PostModel.find().populate("postUser likes");
    return res.status(200).json({
      error: false,
      posts: posts,
    });
  } catch (error) {
    next(error);
  }
};

export const updatePost = async (req, res, next) => {
  const { post, postId } = req.body;
  const user = req.user;
  try {
    if (!user)
      return res
        .status(400)
        .json({ message: "please login first", error: true });
    if (!postId)
      return res.status(400).json({ message: "post not found", error: true });
    const updatePost = await PostModel.findOneAndUpdate(
      {
        _id: postId,
        postUser: user._id,
      },
      {
        post,
      },
      { new: true }
    );
    return res.status(200).json({
      message: "post updated successfully",
      updatePost,
      error: false,
    });
  } catch (error) {
    next(error);
  }
};
export const deletePost = async (req, res, next) => {
  const { postId } = req.body;
  const user = req.user;
  try {
    if (!user)
      return res
        .status(400)
        .json({ message: "please login first", error: true });
    if (!postId)
      return res.status(400).json({ message: "post not found", error: true });
    const post = await PostModel.findOne({
      _id: postId,
      postUser: user._id,
    });
    if (post.image && post.image !== "") {
      const publicId = imagePublicId(post.image);
      await cloudinary.uploader.destroy(publicId);
    }
    const deletePost = await PostModel.findOneAndDelete({
      _id: postId,
      postUser: user._id,
    });
    const postUser = await UserModel.findById(user._id);

    postUser.posts = postUser.posts.filter(
      (post) => post.toString() !== postId.toString()
    );

    await postUser.save();

    return res.status(200).json({
      message: "post deleted successfully",
      error: false,
    });
  } catch (error) {
    next(error);
  }
};

export const likePost = async (req, res, next) => {
  try {
    const { postId } = req.body;
    const user = req.user;
    if (!user)
      return res
        .status(400)
        .json({ message: "please login first", error: true });
    if (!postId)
      return res.status(400).json({ message: "post not found", error: true });

    const likedPost = await PostModel.findByIdAndUpdate(postId, {
      $push: {
        likes: user._id,
      },
    });
    return res.status(200).json({
      error: false,
    });
  } catch (error) {
    next(error);
  }
};
export const deleteLike = async (req, res, next) => {
  try {
    const { postId } = req.body;
    const user = req.user;
    if (!user)
      return res
        .status(400)
        .json({ message: "please login first", error: true });
    if (!postId)
      return res.status(400).json({ message: "post not found", error: true });

    const likedPost = await PostModel.findById(postId);

    likedPost.likes = likedPost.likes.filter(
      (like) => like.toString() !== user._id.toString()
    );

    await likedPost.save();
    return res.status(200).json({
      error: false,
    });
  } catch (error) {
    next(error);
  }
};

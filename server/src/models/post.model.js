import mongoose from "mongoose";

const postSchema = mongoose.Schema(
  {
    post: {
      type: String,
    },
    image: {
      type: String,
    },
    postUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
      },
    ],
  },
  { timestamps: true }
);

export const PostModel = mongoose.model("post", postSchema);

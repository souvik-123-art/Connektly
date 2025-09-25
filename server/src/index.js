import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./lib/db.js";
import { HandleError } from "./middlewares/errorHandle.js";
import userRoute from "./routes/user.route.js";
import postRoute from "./routes/post.route.js";
const app = express();
dotenv.config();
const port = process.env.PORT;
app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);
app.use(cookieParser());
app.use(HandleError);

app.use("/api/auth", userRoute);
app.use("/api/post", postRoute);

connectDB().then(() => {
  app.listen(port, () => {
    console.log("server running on PORT", port);
  });
});

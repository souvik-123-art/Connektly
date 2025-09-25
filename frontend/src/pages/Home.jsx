import React from "react";
import PostInput from "../components/PostInput";
import Profile from "../components/Profile";
import Post from "../components/Post";

const Home = () => {
  return (
    <div className="w-full p-4">
      <div className="container mx-auto">
        <div className="w-full flex justify-between gap-4">
          <Profile />
          <div className="input w-[70%] flex items-center flex-col ">
            <PostInput />
            <div className="bg-gray-200 rounded-full w-full h-[1px]"></div>
            <Post/>
            <Post/>
            <Post/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

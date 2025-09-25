import React, { useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Image, X } from "lucide-react";
const PostInput = () => {
  const fileInputRef = useRef(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file.type.startsWith("image/")) {
      return toast.error("please select a image");
    }
    setSelectedFile(file);
    const imgurl = URL.createObjectURL(file);
    setImagePreview(imgurl);
  };

  const removeImg = () => {
    setSelectedFile(null);
    setImagePreview(null);
    fileInputRef.current.value = "";
  };
  return (
    <div className="w-full mb-5">
      <div className="relative ">
        <textarea
          rows={8}
          placeholder="write your post..."
          className="border pb-20  dark:border-white/50 rounded-md px-6 py-2 w-full resize-none outline-none focus:border-black/40 dark:focus:border-white bg-transparent"
        ></textarea>
        <div className="absolute right-3 bottom-5  flex items-end justify-center gap-4">
          {imagePreview && (
            <div className="">
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-16 h-16 object-cover rounded-lg border dark:border-zinc-700 border-gray-200"
                />
                <button
                  onClick={removeImg}
                  className="absolute text-white bg-red-700 rounded-full -top-1.5 -right-1.5 w-5 h-5 hover:scale-95 cursor-pointer transition duration-300 bg-base-300
              flex items-center justify-center"
                  type="button"
                >
                  <X className="size-3" />
                </button>
              </div>
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleImageChange}
          />

          <button
            type="button"
            disabled={imagePreview ? true : false}
            className={`flex btn btn-circle text-sm
                     ${
                       imagePreview
                         ? "text-blue-500"
                         : "dark:text-zinc-200 text-black"
                     } items-center justify-center gap-2 px-4 py-2 bg-gray-200 dark:bg-[#222] rounded-full hover:opacity-70 transition duration-300 cursor-pointer`}
            onClick={() => fileInputRef.current?.click()}
          >
            {" "}
            Upload Image
            <Image size={18} />
          </button>
          <Button className="dark:bg-[#222] hover:bg-[#222] dark:hover:bg-gray-200 bg-gray-200 hover:text-white dark:hover:text-black dark:text-white text-black rounded-full">
            Post
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PostInput;

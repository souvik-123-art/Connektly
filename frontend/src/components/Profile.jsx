import { Camera, Mail, User } from "lucide-react";
import React, { useRef, useState } from "react";
import { useAuthStore } from "../store/authStore";
import toast from "react-hot-toast";

const Profile = () => {
  const { user, message, error, uploadAvatar, uploading } = useAuthStore();
  const [imagePreview, setImagePreview] = useState(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) {
      return toast.error("please select image");
    }

    const imgurl = URL.createObjectURL(file);
    setImagePreview(imgurl);
    const formData = new FormData();
    formData.append("avatar", file);
    await uploadAvatar(formData).then(() => {
      if (error === false) {
        toast.success(message);
      } else {
        toast.error(message);
      }
    });
  };
  return (
    <div className="w-[30%] h-[80vh] dark:bg-[#1e1e1e] bg-[#f1f1f1] rounded-md top-[100px] left-0 sticky ">
      <div className="max-w-2xl mx-auto p-4 py-8 ">
        <div className="bg-base-300 rounded-xl p-6 space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-semibold ">Profile</h1>
            <p className="mt-2">Your profile information</p>
          </div>

          {/* avatar upload section */}

          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <img
                src={imagePreview || user?.avatar || "/profile.png"}
                alt="Profile"
                className="size-32 rounded-full object-cover border-4 "
              />
              <label
                htmlFor="avatar-upload"
                className={`
                  absolute bottom-0 right-0 
                  bg-base-content hover:scale-105
                  p-2 rounded-full cursor-pointer 
                  transition-all duration-200
                  ${uploading ? "animate-pulse pointer-events-none" : ""}
                  `}
              >
                <Camera className="w-5 h-5 text-base-200" />
                <input
                  type="file"
                  id="avatar-upload"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                />
              </label>
            </div>
            <p className="text-sm text-zinc-400">
              {uploading
                ? "Uploading..."
                : "Click the camera icon to update your photo"}
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-1.5">
              <div className="text-sm text-zinc-400 flex items-center gap-2">
                <User className="w-4 h-4" />
                Full Name
              </div>
              <p className="px-4 py-2.5 bg-base-200 rounded-lg border">
                {user?.name}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="text-sm text-zinc-400 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address
              </div>
              <p className="px-4 py-2.5 bg-base-200 rounded-lg border">
                {user?.email}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

import { useState } from "react";
import { ThumbsUp, MessageCircle, Share2 } from "lucide-react";

export default function Post() {
  const [liked, setLiked] = useState(false);

  return (
    <div className="w-full mt-5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm mb-6">
      {/* Post Header */}
      <div className="flex items-center gap-3 p-4">
        <img
          src="https://i.pravatar.cc/40"
          alt="user"
          className="w-10 h-10 rounded-full"
        />
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white">
            John Doe
          </h3>
          <p className="text-sm text-gray-500">2 hrs ago</p>
        </div>
      </div>

      {/* Post Text */}
      <div className="px-4 pb-3">
        <p className="text-gray-800 dark:text-gray-200">
          Just enjoying a sunny day 🌞 #happy #weekend
        </p>
      </div>

      {/* Post Image */}
      <div>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyBVPJ6fLwWmAg2R5z1N5Y_ZXTbk9aA1bAkA&s"
          alt="post"
          className="w-full max-h-[450px] object-cover"
        />
      </div>

      {/* Actions */}
      <div className="px-4 py-2 flex justify-between text-gray-600 dark:text-gray-400 text-sm">
        <span>123 Likes</span>
      </div>

      {/* Buttons */}
      <div className="flex justify-around border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setLiked(!liked)}
          className={`flex items-center gap-2 py-2 flex-1 justify-center ${
            liked ? "text-blue-600" : ""
          }`}
        >
          <ThumbsUp size={18} /> Like
        </button>
      </div>
    </div>
  );
}

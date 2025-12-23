import React from "react";
import { AiOutlineHeart, AiOutlineRetweet, AiOutlineComment, AiOutlineShareAlt } from "react-icons/ai";
import { BsDot } from "react-icons/bs";
import { RxAvatar } from "react-icons/rx";

const FeedCard: React.FC = () => {
  return (
    <div className="border-b border-gray-800 p-4 hover:bg-gray-900/50 transition-colors cursor-pointer">
      <div className="flex gap-3">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <RxAvatar className="text-4xl text-gray-500" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center text-sm">
            <span className="font-bold text-white hover:underline">Abhijit Shaw</span>
            <span className="text-gray-500 ml-1">@abhijit</span>
            <BsDot className="text-gray-500 mx-1" />
            <span className="text-gray-500 hover:underline">1h</span>
          </div>

          {/* Tweet Content */}
          <p className="mt-1 text-[15px] text-gray-100 leading-5">
            This is a sample tweet content. Clean layout, proper spacing,
            and Twitter-like feel using Tailwind CSS. #TwitterClone #WebDev
          </p>

          {/* Action Buttons */}
          <div className="flex justify-between mt-3 max-w-md text-gray-500">
            <button className="flex items-center group">
              <div className="p-2 rounded-full group-hover:bg-blue-900/20 group-hover:text-blue-500">
                <AiOutlineComment className="w-5 h-5" />
              </div>
              <span className="text-xs ml-1 group-hover:text-blue-500">24</span>
            </button>
            
            <button className="flex items-center group">
              <div className="p-2 rounded-full group-hover:bg-green-900/20 group-hover:text-green-500">
                <AiOutlineRetweet className="w-5 h-5" />
              </div>
              <span className="text-xs ml-1 group-hover:text-green-500">12</span>
            </button>
            
            <button className="flex items-center group">
              <div className="p-2 rounded-full group-hover:bg-pink-900/20 group-hover:text-pink-500">
                <AiOutlineHeart className="w-5 h-5" />
              </div>
              <span className="text-xs ml-1 group-hover:text-pink-500">156</span>
            </button>
            
            <button className="flex items-center group">
              <div className="p-2 rounded-full group-hover:bg-blue-900/20 group-hover:text-blue-500">
                <AiOutlineShareAlt className="w-5 h-5" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedCard;

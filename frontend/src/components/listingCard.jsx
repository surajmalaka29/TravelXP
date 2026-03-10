import React, { useState } from "react";
import { FiMapPin, FiArrowRight } from "react-icons/fi";
import { FaHeart, FaRegHeart } from "react-icons/fa";

export default function ListingCard({
  image,
  location,
  title,
  description,
  category, 
  authorName,
  authorAvatarUrl,
  authorInitials,
  timePosted,
  avatarColor = "bg-blue-100 text-blue-600",
}) {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col h-full group">
      
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        
        {category && (
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-gray-700 shadow-sm z-10 uppercase tracking-wider">
            {category}
          </div>
        )}

        
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform z-10"
        >
          {isLiked ? (
            <FaHeart className="text-red-500 w-4 h-4" />
          ) : (
            <FaRegHeart className="text-gray-400 w-4 h-4" />
          )}
        </button>
      </div>

      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center text-[#0073b1] text-xs font-bold tracking-wider uppercase mb-2">
          <FiMapPin className="mr-1 w-3 h-3" />
          {location}
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
          {title}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-grow">
          {description}
        </p>

        
        <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
          <div className="flex items-center gap-3">
            {authorAvatarUrl ? (
              <img
                src={authorAvatarUrl}
                alt={authorName}
                className="w-8 h-8 rounded-full object-cover border border-gray-200"
              />
            ) : (
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${avatarColor}`}
              >
                {authorInitials}
              </div>
            )}
            <div>
              <p className="text-sm font-bold text-gray-900 leading-none mb-1">
                {authorName}
              </p>
              <p className="text-[11px] text-gray-400">{timePosted}</p>
            </div>
          </div>

          <button className="text-[#0073b1] group-hover:translate-x-1 transition-transform">
            <FiArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

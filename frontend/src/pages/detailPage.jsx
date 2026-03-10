import React, { useState } from "react";
import { FiMapPin } from "react-icons/fi";
import { FaStar, FaPhoneAlt, FaCheckCircle } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import HeaderHome from "../components/headerHome";

export default function ListingDetail({
  heroImage = "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200&auto=format&fit=crop",
  title = "Sunset Paddleboarding",
  price = 45,
  location = "Maldives",

  experienceTags = [
    {
      name: "Top-tier Board",
      iconUrl: "https://cdn-icons-png.flaticon.com/512/3054/3054819.png",
    },
    {
      name: "HD Photos",
      iconUrl: "https://cdn-icons-png.flaticon.com/512/3233/3233042.png",
    },
    {
      name: "Refreshments",
      iconUrl: "https://cdn-icons-png.flaticon.com/512/3054/3054884.png",
    },

    { name: "Expert Guide", iconUrl: null },
  ],
}) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <>
      <HeaderHome />
      <div className="min-h-screen bg-[#f4f7fb] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="w-full h-[300px] md:h-[450px] rounded-3xl overflow-hidden mb-10 shadow-sm bg-gray-200">
            <img
              src={heroImage}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col lg:flex-row gap-12 relative">
            <div className="lg:w-2/3">
              <div className="flex items-center text-[#0073b1] text-sm font-bold tracking-wider uppercase mb-3">
                <FiMapPin className="mr-2 w-4 h-4" />
                {location}
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-8 tracking-tight">
                {title}
              </h1>

              <div className="flex items-center justify-between py-5 border-y border-gray-200 mb-8">
                <div className="flex items-center gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop"
                    alt="Alex T."
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      Hosted by Alex T.
                    </h3>
                    <p className="text-sm text-gray-500 flex items-center">
                      Professional Experience Creator • 4.98{" "}
                      <FaStar className="text-gray-900 ml-1 w-3 h-3" />
                    </p>
                  </div>
                </div>
                <button className="hidden sm:block px-5 py-2 bg-blue-50 text-[#0073b1] font-semibold rounded-full text-sm hover:bg-blue-100 transition-colors">
                  Contact Host
                </button>
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-4">
                About this experience
              </h2>
              <div className="text-gray-600 space-y-4 leading-relaxed mb-10">
                <p>
                  Glide across the crystalline turquoise waters of the Maldives
                  as the sky transforms into a canvas of fiery oranges, soft
                  pinks, and deep purples. Our sunset paddleboarding session is
                  designed for those looking to find peace and connection with
                  nature in one of the world's most beautiful destinations.
                </p>
              </div>

              {experienceTags && experienceTags.length > 0 && (
                <div className="flex flex-wrap gap-4 mb-12">
                  {experienceTags.map((tag, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-full shadow-sm text-sm font-semibold text-gray-700"
                    >
                      {tag.iconUrl ? (
                        <img
                          src={tag.iconUrl}
                          alt={tag.name}
                          className="w-5 h-5 object-contain"
                        />
                      ) : (
                        <FaCheckCircle className="text-[#0073b1] w-4 h-4" />
                      )}
                      {tag.name}
                    </div>
                  ))}
                </div>
              )}

              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Where you'll be
              </h2>
              <div className="w-full h-[300px] bg-sky-200 rounded-3xl flex items-center justify-center mb-10 relative overflow-hidden shadow-inner">
                <MdLocationOn className="text-[#0073b1] w-12 h-12 drop-shadow-md z-10" />
              </div>
            </div>

            {/* දකුණු පස කොටස (Sticky Booking Card) */}
            <div className="lg:w-1/3">
              <div className="sticky top-28 bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-3xl font-extrabold text-gray-900">
                      ${price}
                    </span>
                    <span className="text-gray-500 text-sm ml-1">/ person</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center text-sm font-bold text-gray-900">
                      <FaStar className="text-yellow-400 mr-1 w-4 h-4" /> 4.9
                    </div>
                    <a
                      href="#"
                      className="text-xs text-gray-400 underline mt-0.5"
                    >
                      (124 reviews)
                    </a>
                  </div>
                </div>

                <button className="w-full bg-[#0073b1] hover:bg-blue-800 text-white font-bold py-4 rounded-xl flex items-center justify-center transition-colors mb-4 shadow-md">
                  <FaPhoneAlt className="mr-3 w-4 h-4" /> +1 234 567 890
                </button>

                <p className="text-xs text-center text-gray-500 mb-6 pb-6 border-b border-gray-100">
                  Contact host directly via phone to check availability and
                  book.
                </p>

                <div className="mb-6">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 text-center">
                    Rate this experience
                  </p>
                  <div className="flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <FaStar
                          className={`w-7 h-7 ${
                            (hoverRating || rating) >= star
                              ? "text-yellow-400 drop-shadow-sm"
                              : "text-gray-200"
                          } transition-colors duration-200`}
                        />
                      </button>
                    ))}
                  </div>
                  {rating > 0 && (
                    <p className="text-center text-xs text-[#0073b1] font-semibold mt-2">
                      You rated this {rating} stars!
                    </p>
                  )}
                </div>

                <div className="pt-4 text-center">
                  <a
                    href="#"
                    className="text-[10px] font-bold text-gray-400 uppercase tracking-widest hover:text-gray-600 transition-colors"
                  >
                    Host Dashboard
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

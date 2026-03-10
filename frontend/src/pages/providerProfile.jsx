import React, { useState } from "react";
import {
  FaStar,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaHeart,
  FaRegHeart,
} from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { FiArrowRight, FiChevronDown } from "react-icons/fi";
import ListingCard from "../components/listingCard";
import HeaderHome from "../components/headerHome";

const listingsData = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop",
    location: "Maldives",
    title: "Sunset Paddleboarding",
    category: "Water Sports",
    description:
      "A relaxing evening on the water watching the sun dip below the horizon.",
    authorName: "Alex T.",
    authorInitials: "AT",
    timePosted: "2 hours ago",
    avatarColor: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=800&auto=format&fit=crop",
    location: "Bali",
    title: "Jungle Eco-Tour",
    category: "Jungle Tours",
    description:
      "Discover hidden waterfalls and rare exotic birds in the heart of the...",
    authorName: "Sarah K.",
    authorInitials: "SK",
    authorAvatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    timePosted: "5 hours ago",
    avatarColor: "bg-orange-100 text-orange-600",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800&auto=format&fit=crop",
    location: "Phi Phi Islands",
    title: "Island Hopping",
    category: "Beaches",
    description:
      "Explore the best hidden coves and white sand beaches of the...",
    authorName: "Mike J.",
    authorInitials: "MJ",
    timePosted: "1 day ago",
    avatarColor: "bg-green-100 text-green-600",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1546505856-4c4f938d21c9?q=80&w=800&auto=format&fit=crop",
    location: "Great Barrier Reef",
    title: "Coral Reef Snorkeling",
    category: "Eco-Tours",
    description:
      "Swim alongside sea turtles and vibrant coral formations in the...",
    authorName: "Elena R.",
    authorInitials: "ER",
    timePosted: "3 hours ago",
    avatarColor: "bg-purple-100 text-purple-600",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    location: "Seychelles",
    title: "Private Beach Picnic",
    category: "Beaches",
    description:
      "Enjoy a curated gourmet lunch on one of the world's most exclusive...",
    authorName: "Leo B.",
    authorInitials: "LB",
    timePosted: "8 hours ago",
    avatarColor: "bg-teal-100 text-teal-600",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=800&auto=format&fit=crop",
    location: "Thailand",
    title: "Railay Rock Climbing",
    category: "Jungle Tours",
    description:
      "Scale iconic limestone cliffs overlooking the turquoise Andama...",
    authorName: "Chris M.",
    authorInitials: "CM",
    timePosted: "12 hours ago",
    avatarColor: "bg-gray-100 text-gray-600",
  },
];

export default function ProviderProfile() {
  return (
    <>
    <HeaderHome/>
    <div className="min-h-screen bg-[#f4f7fb] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* 1. Provider Header Card (ඉහළින්ම ඇති කොටස) */}
        <div className="bg-white rounded-4xl shadow-sm border border-gray-100 p-6 sm:p-10 flex flex-col md:flex-row gap-8 items-center md:items-start">
          {/* Profile Image & Status */}
          <div className="relative shrink-0">
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
                alt="Alex T."
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Provider Details */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-3 mb-1">
              <h1 className="text-3xl font-extrabold text-gray-900">Alex T.</h1>
            </div>

            <h2 className="text-[15px] font-bold text-accent mb-4">
              Professional Experience Creator
            </h2>

            <p className="text-sm text-gray-600 leading-relaxed mb-4 max-w-2xl">
              Passionate about sharing hidden gems and local culture in the
              tropical islands. With over 8 years of guiding experience, I
              specialize in sustainable tourism and off-the-beaten-path
              adventures. Let's create memories that last a lifetime!
            </p>

            {/* Ratings & Location */}
            <div className="flex items-center justify-center md:justify-start gap-4 text-sm">
              <div className="flex items-center text-gray-500">
                <FaStar className="text-orange-400 mr-1.5" />
                <span className="font-bold text-gray-900 mr-1">4.9</span>
                (124 reviews)
              </div>
              <div className="flex items-center text-gray-500">
                <FaMapMarkerAlt className="text-accent mr-1.5" />
                Bali, Indonesia
              </div>
            </div>
          </div>

          {/* Contact Action Box (දකුණු පස) */}
          <div className="w-full md:w-72 bg-gray-50 rounded-3xl p-6 border border-gray-100 flex flex-col shrink-0">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
              Direct Contact
            </p>
            <p className="text-xl font-black text-gray-900 mb-5">
              +62 812 3456 7890
            </p>

            <div className="space-y-3">
              <button className="w-full bg-[#25D366] hover:bg-green-600 text-white py-3 rounded-full font-bold text-sm transition-colors flex items-center justify-center shadow-sm">
                <FaWhatsapp className="text-xl mr-2" /> WhatsApp Me
              </button>
              <button className="w-full bg-blue-50 hover:bg-blue-100 text-accent py-3 rounded-full font-bold text-sm transition-colors">
                Save to Contacts
              </button>
            </div>
          </div>
        </div>

        {/* 2. Experiences Section */}
        <div>
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <h2 className="text-2xl font-extrabold text-gray-900">
              Experiences by Alex
            </h2>
            <div className="flex items-center text-sm font-semibold text-gray-500">
              Sort by:{" "}
              <span className="text-accent font-bold ml-2 flex items-center cursor-pointer">
                Popularity <FiChevronDown className="ml-1" />
              </span>
            </div>
          </div>

          {/* Listings Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {listingsData.map((listing) => (
              <ListingCard
                key={listing.id}
                image={listing.image}
                location={listing.location}
                title={listing.title}
                category={listing.category}
                description={listing.description}
                authorName={listing.authorName}
                authorInitials={listing.authorInitials}
                authorAvatarUrl={listing.authorAvatarUrl}
                timePosted={listing.timePosted}
                avatarColor={listing.avatarColor}
              />
            ))}
          </div>

          {/* Load More Button */}
          <div className="mt-10 flex justify-center">
            <button className="px-8 py-3 rounded-full border-2 border-accent text-accent font-bold text-sm hover:bg-blue-50 transition-colors">
              Load More Experiences
            </button>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

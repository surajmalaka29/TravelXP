import React, { useState } from "react";
import HeaderHome from "../components/headerHome";
import ListingCard from "../components/listingCard";

import { FiGrid, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaUmbrellaBeach, FaTree, FaWater, FaLeaf } from "react-icons/fa";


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

const categories = [
  { name: "All", icon: <FiGrid className="w-4 h-4 mr-2" /> },
  { name: "Beaches", icon: <FaUmbrellaBeach className="w-4 h-4 mr-2" /> },
  { name: "Jungle Tours", icon: <FaTree className="w-4 h-4 mr-2" /> },
  { name: "Water Sports", icon: <FaWater className="w-4 h-4 mr-2" /> },
  { name: "Eco-Tours", icon: <FaLeaf className="w-4 h-4 mr-2" /> },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredListings =
    activeCategory === "All"
      ? listingsData
      : listingsData.filter((listing) => listing.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#f4f7fb]">
      <HeaderHome />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="flex overflow-x-auto hide-scrollbar gap-3 mb-8 pb-2">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={`flex items-center px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors border ${
                activeCategory === category.name
                  ? "bg-[#0073b1] text-white border-[#0073b1] shadow-sm"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              {category.icon}
              {category.name}
            </button>
          ))}
        </div>

        
        {filteredListings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredListings.map((listing) => (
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
        ) : (
          
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <FaUmbrellaBeach className="w-16 h-16 mb-4 opacity-20" />
            <h3 className="text-xl font-semibold text-gray-600">
              No experiences found
            </h3>
            <p className="mt-2 text-sm">Try selecting a different category.</p>
          </div>
        )}

        
        {filteredListings.length > 0 && (
          <div className="mt-12 flex justify-center">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
              <button className="flex items-center px-3 py-2 text-sm font-medium text-gray-500 hover:text-[#0073b1] disabled:opacity-50">
                <FiChevronLeft className="w-4 h-4 mr-1" /> Previous
              </button>
              <div className="hidden sm:flex items-center gap-1">
                <button className="w-8 h-8 flex justify-center items-center rounded-full bg-[#0073b1] text-white text-sm font-bold">
                  1
                </button>
              </div>
              <button className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#0073b1]">
                Next <FiChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

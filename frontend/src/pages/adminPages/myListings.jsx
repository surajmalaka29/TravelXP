import { useState } from "react";
import HeaderAdmin from "../../components/Headeradmin";
import AdminSidebar from "../../components/sidebarAdmin";
import {
  FiEdit2,
  FiTrash2,
  FiPlus,
  FiMapPin,
  FiStar,
  FiEye,
} from "react-icons/fi";

export default function MyListings() {
  const [listings, setListings] = useState([
    {
      id: 1,
      title: "Sunset Paddleboarding",
      location: "Maldives",
      price: 45,
      rating: 4.9,
      views: 1205,
      status: "Active",
      image:
        "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Jungle Eco-Tour",
      location: "Bali",
      price: 85,
      rating: 4.8,
      views: 843,
      status: "Active",
      image:
        "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Private Beach Picnic",
      location: "Seychelles",
      price: 120,
      rating: 0,
      views: 12,
      status: "Draft",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    },
  ]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this listing?")) {
      setListings((prevListings) =>
        prevListings.filter((listing) => listing.id !== id),
      );
    }
  };

  return (
    <div className="flex h-screen bg-[#f4f7fb] overflow-hidden">
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-1">
                My Listings
              </h1>
              <p className="text-sm font-semibold text-gray-500">
                Manage your travel experiences and track their performance.
              </p>
            </div>

            <button className="bg-[#0073b1] hover:bg-blue-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-colors shadow-sm flex items-center gap-2">
              <FiPlus className="w-4 h-4" />
              Add New Listing
            </button>
          </div>

          {listings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-10">
              {listings.map((listing) => (
                <div
                  key={listing.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-300"
                >
                  <div className="relative h-48 w-full">
                    <img
                      src={listing.image}
                      alt={listing.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-sm ${
                          listing.status === "Active"
                            ? "bg-green-500 text-white"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {listing.status}
                      </span>
                    </div>
                    <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-sm">
                      <span className="font-extrabold text-gray-900">
                        ${listing.price}
                      </span>
                      <span className="text-[10px] text-gray-500 font-bold ml-1">
                        /pp
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col grow">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center text-[#0073b1] text-[11px] font-extrabold tracking-wider uppercase">
                        <FiMapPin className="mr-1 w-3 h-3" />
                        {listing.location}
                      </div>
                      <div className="flex items-center text-xs font-bold text-gray-700">
                        <FiStar className="text-yellow-400 w-3.5 h-3.5 mr-1" />
                        {listing.rating > 0 ? listing.rating : "New"}
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-4 line-clamp-1">
                      {listing.title}
                    </h3>

                    <div className="flex items-center gap-4 border-t border-gray-100 pt-4 mt-auto">
                      <div className="flex items-center text-xs font-semibold text-gray-500">
                        <FiEye className="w-4 h-4 mr-1.5 text-gray-400" />
                        {listing.views} views
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 border-t border-gray-100 p-3 flex gap-2">
                    <button className="flex-1 bg-white border border-gray-200 text-gray-700 hover:text-[#0073b1] hover:border-[#0073b1] py-2 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-sm">
                      <FiEdit2 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(listing.id)}
                      className="flex-1 bg-white border border-gray-200 text-red-500 hover:bg-red-50 hover:border-red-200 py-2 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <FiTrash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 p-12 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-[#0073b1] mb-4">
                <FiMapPin className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                No listings found
              </h2>
              <p className="text-sm text-gray-500 mb-6 max-w-sm">
                You haven't created any travel experiences yet. Click the button
                below to publish your first listing!
              </p>
              <button className="bg-[#0073b1] hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-bold text-sm transition-colors shadow-sm flex items-center gap-2">
                <FiPlus className="w-4 h-4" />
                Create First Listing
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

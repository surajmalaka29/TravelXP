import HeaderAdmin from "../../components/Headeradmin";
import AdminSidebar from "../../components/sidebarAdmin";
import { useState } from "react";

import { FiPlus, FiCamera, FiX, FiCheckCircle, FiInfo } from "react-icons/fi";
import { FaHiking, FaCocktail, FaUsers, FaLeaf } from "react-icons/fa";

export default function CreateExp() {
  const [title, setTitle] = useState("");
  
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  
  const [category, setCategory] = useState("Adventure");
  const [price, setPrice] = useState("45");

  
  const [selectedTags, setSelectedTags] = useState([]);

  
  const [imagePreview, setImagePreview] = useState(
    "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=600&auto=format&fit=crop",
  );

  
  const categories = [
    { name: "Adventure", icon: <FaHiking />, desc: "Hiking, water sports" },
    { name: "Relaxation", icon: <FaCocktail />, desc: "Beaches, spa" },
    { name: "Culinary", icon: <FaUsers />, desc: "Cooking classes" },
    { name: "Cultural", icon: <FaLeaf />, desc: "Temple visits, arts" },
  ];

  
  const availableTags = [
    "Top-tier Board",
    "HD Photos",
    "Refreshments",
    "Expert Guide",
    "Transportation",
    "Meals Included",
  ];

  
  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  return (
    <div className="flex h-screen bg-[#f4f7fb] overflow-hidden">
      
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        

        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-1.5">
                Create a new Experience
              </h1>
              <p className="text-sm font-semibold text-gray-500">
                This experience will be public on the Tropical Travels
                marketplace.
              </p>
            </div>

            <button className="bg-[#0073b1] hover:bg-blue-800 text-white px-7 py-3 rounded-xl font-bold text-sm transition-colors shadow-sm flex items-center gap-2.5">
              <FiCheckCircle className="w-4 h-4" />
              Publish Experience
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
            {/* වම් පස Column: Basic Information */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">
                  Basic Information
                </h2>

                <div className="space-y-6">
                  {/* Title & Location (එක පෙළට හෝ යටින් යට) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Experience Title */}
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-2">
                        Experience Title
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., Sunset Paddleboarding"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0073b1]/40 text-sm font-medium text-gray-900"
                      />
                    </div>

                    {/* Location */}
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-2">
                        Location
                      </label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g., Maldives"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0073b1]/40 text-sm font-medium text-gray-900"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      rows="5"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      maxLength="500"
                      placeholder="Provide a detailed description of what guests will experience..."
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0073b1]/40 text-sm font-medium text-gray-900 resize-none"
                    ></textarea>
                    <div className="text-right text-xs font-semibold text-gray-400 mt-1.5">
                      {description.length} / 500 characters
                    </div>
                  </div>

                  {/* Category Selection */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-3">
                      Category
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {categories.map((cat) => (
                        <div
                          key={cat.name}
                          onClick={() => setCategory(cat.name)}
                          className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                            category === cat.name
                              ? "bg-[#0073b1]/5 border-[#0073b1] shadow-inner"
                              : "bg-white border-gray-100 hover:border-gray-200 hover:bg-gray-50"
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-sm ${
                              category === cat.name
                                ? "bg-[#0073b1] text-white"
                                : "bg-gray-100 text-[#0073b1]"
                            }`}
                          >
                            {cat.icon}
                          </div>
                          <div>
                            <h4
                              className={`text-sm font-bold ${category === cat.name ? "text-[#0073b1]" : "text-gray-900"}`}
                            >
                              {cat.name}
                            </h4>
                            <p className="text-[11px] text-gray-500 font-medium">
                              {cat.desc}
                            </p>
                          </div>
                          {category === cat.name && (
                            <FiCheckCircle className="w-5 h-5 text-[#0073b1] ml-auto" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Experience Tags (Multiple Selection) */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-3">
                      Experience Tags
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {availableTags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleTag(tag)}
                          className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${
                            selectedTags.includes(tag)
                              ? "bg-[#0073b1] text-white border-[#0073b1]"
                              : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* දකුණු පස Column: Media & Pricing */}
            <div className="space-y-6">
              {/* Single Experience Media Card */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex flex-col mb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-1">
                    Cover Image
                  </h2>
                  <p className="text-xs font-medium text-gray-400">
                    Upload a main photo for your experience.
                  </p>
                </div>

                {/* පින්තූරයක් නොමැති විට පෙන්වන කොටස */}
                {!imagePreview ? (
                  <div className="w-full h-48 border-2 border-gray-200 border-dashed rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer bg-gray-50 hover:border-[#0073b1] hover:bg-blue-50 transition-colors">
                    <FiCamera className="w-10 h-10 text-gray-300 mb-2" />
                    <p className="text-xs font-bold text-gray-600">
                      Drag or click to upload
                    </p>
                    <p className="text-[10px] text-gray-400 font-semibold mt-1">
                      Supports: JPG, PNG, up to 10MB
                    </p>
                  </div>
                ) : (
                  /* පින්තූරය ඇති විට පෙන්වන කොටස */
                  <div className="relative w-full h-48 rounded-2xl overflow-hidden shadow-sm border border-gray-200 group">
                    <img
                      src={imagePreview}
                      alt="Cover Preview"
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => setImagePreview(null)}
                      className="absolute top-2 right-2 bg-black/60 text-white p-1.5 rounded-full text-xs backdrop-blur-sm hover:bg-black/80 transition-colors"
                      title="Remove Image"
                    >
                      <FiX className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Pricing Card */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex flex-col mb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-1">
                    Pricing
                  </h2>
                  <p className="text-xs font-medium text-gray-400">
                    Set your experience price per person.
                  </p>
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-bold text-gray-700 mb-2">
                    Base Price (USD)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-extrabold text-gray-400">
                      $
                    </span>
                    <input
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="45"
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0073b1]/40 text-sm font-extrabold text-gray-900"
                    />
                  </div>
                  <p className="text-[11px] text-gray-400 font-semibold mt-1.5 flex items-center gap-1">
                    <FiInfo className="w-3 h-3" /> Currency will be displayed in
                    US Dollars.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

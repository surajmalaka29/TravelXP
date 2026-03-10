import React from "react";
import { FiGrid, FiList, FiSettings, FiLogOut, FiSun } from "react-icons/fi";
import { MdOutlineAccountBalanceWallet } from "react-icons/md";
import { FaCompass } from "react-icons/fa";

export default function AdminSidebar({ activeTab = "Settings" }) {
  
  const menuItems = [
    { name: "Dashboard", icon: <FiGrid className="w-5 h-5" /> },
    { name: "My Listings", icon: <FiList className="w-5 h-5" /> },
    { name: "Settings", icon: <FiSettings className="w-5 h-5" /> },
  ];

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col justify-between sticky top-0">
      
      <div>
        <div className="p-6 flex items-center gap-3">
          <div className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0073b1] text-white rounded-full flex justify-center items-center shadow-md">
                    <FaCompass className="text-2xl md:text-3xl" />
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-[#0073b1] tracking-tight">
                    TravelXP
                  </h1>
        </div>
          
        </div>

        
        <nav className="px-4 mt-2 flex flex-col gap-1.5">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === item.name
                  ? "bg-[#0073b1] text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </nav>
      </div>

     
      <div className="p-4 mb-2">
        <div className="bg-gray-50 hover:bg-gray-100 transition-colors rounded-2xl p-3 flex items-center justify-between cursor-pointer border border-gray-100 group">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-teal-600/80 flex items-center justify-center text-white text-sm font-bold border-2 border-white shadow-sm">
              MS
            </div>
            <div className="text-left">
              <p className="text-[13px] font-extrabold text-gray-900 leading-none mb-0.5">
                Marco Silva
              </p>
            </div>
          </div>

          <button className="text-gray-400 hover:text-red-500 transition-colors p-1">
            <FiLogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

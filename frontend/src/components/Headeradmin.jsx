import React from "react";
import { FiSearch, FiBell, FiMenu } from "react-icons/fi";

export default function HeaderAdmin() {
  return (
   
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-40 w-full">
     

     <div>
        <h1 className="text-xl font-bold text-gray-900">Welcome Back, Malaka</h1>
        <p className="text-sm font-light text-gray-400"> Here's what's happening today in paradise.</p>
        </div>
      <div className="flex items-center gap-4 flex-1">
       
        <button className="md:hidden text-gray-500 hover:text-[#0073b1] transition-colors focus:outline-none">
          <FiMenu className="w-6 h-6" />
        </button>

   
        
      </div>

     
      <div className="flex items-center gap-5 sm:gap-6">
    

        <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity pl-4 border-l border-gray-100">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop"
            alt="User Profile"
            className="w-8 h-8 rounded-full object-cover border border-gray-200"
          />
          
          <span className="hidden sm:block text-sm font-bold text-gray-700">
            Marco Silva
          </span>
        </div>
      </div>
    </header>
  );
}


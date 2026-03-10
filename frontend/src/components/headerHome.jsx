
import { FaCompass } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";

export default function HeaderHome() {
  return (
    
    <header className="w-full h-20 bg-white shadow-sm border-b border-gray-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-50">
      
      <div className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity">
        <div className="w-10 h-10 md:w-12 md:h-12 bg-[#0073b1] text-white rounded-full flex justify-center items-center shadow-md">
          <FaCompass className="text-2xl md:text-3xl" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-[#0073b1] tracking-tight">
          TravelXP
        </h1>
      </div>

      
      <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <FiSearch className="text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search tropical listings..."
          className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#0073b1]/40 focus:border-[#0073b1] transition-all text-sm text-gray-700 placeholder-gray-400"
        />
      </div>

      
      <div className="flex items-center gap-4 md:gap-6">
        <button className="hidden sm:block text-sm font-semibold text-gray-600 hover:text-[#0073b1] transition-colors">
          Sign In
        </button>
        <button className="px-5 py-2.5 bg-[#0073b1] text-white rounded-full text-sm font-semibold hover:bg-blue-800 shadow-sm hover:shadow transition-all">
          Sign Up
        </button>
      </div>
    </header>
  );
}

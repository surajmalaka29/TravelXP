
import AdminSidebar from "../components/sidebarAdmin";
import HeaderAdmin from "../components/Headeradmin";

import { FiCamera } from "react-icons/fi";

import Settings from "./adminPages/settings";
import MyListings from "./adminPages/myListings";
import CreateExp from "./adminPages/createExp";
import Dashboard from "./adminPages/dashboard";
import { Route, Routes } from "react-router-dom";

export default function Admin() {
  return (
    <div className="flex h-screen bg-[#f4f7fb] overflow-hidden">
      <AdminSidebar />

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <HeaderAdmin />

        {/* <Settings/> */}

        {/* <MyListings/> */}

        {/* <CreateExp /> */}

        
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/my-listings" element={<MyListings />} />
          <Route path="/create-experience" element={<CreateExp />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>

      </div>
    </div>
  );
}

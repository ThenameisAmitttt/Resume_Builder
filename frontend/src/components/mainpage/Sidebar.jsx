import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Palette, Folder, LogOut } from "lucide-react";

const Sidebar = ({ children }) => {

  const navigate = useNavigate();
  function handleLogout(){
    localStorage.removeItem("user")

    navigate("/login")

  }

  return (
    <div className="flex">

      {/* Sidebar */}
      <div className="w-64 bg-[#243b6b] text-white flex flex-col">
        
        {/* Logo / Header inside sidebar */}
        <div className="p-4 text-lg font-bold border-b border-gray-600">
          📄 Resume Builder
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col mt-4 gap-2 px-2">

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-md ${
                isActive ? "bg-blue-600" : "hover:bg-blue-500"
              }`
            }
          >
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink
            to="/templates"
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-md ${
                isActive ? "bg-blue-600" : "hover:bg-blue-500"
              }`
            }
          >
            <Palette size={18} />
            Templates
          </NavLink>

          <NavLink
            to="/resumes"
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-md ${
                isActive ? "bg-blue-600" : "hover:bg-blue-500"
              }`
            }
          >
            <Folder size={18} />
            My Resumes
          </NavLink>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 p-3 rounded-md hover:bg-red-500 mt-auto"
          >
            <LogOut size={18} />
            Logout
          </button>

        </nav>
      </div>

      {/* Main Content */}
      
    </div>
  );
};

export default Sidebar;
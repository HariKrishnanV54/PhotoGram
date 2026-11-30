import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaCompass,
  FaHeart,
  FaBagShopping,
  FaCloudArrowUp,
  FaCameraRetro,
} from "react-icons/fa6";

function SideBar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
      isActive
        ? "bg-slate-900 text-white"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <aside className="w-60 bg-white border-r border-slate-200 min-h-screen p-5 hidden md:flex flex-col shrink-0">
      <div className="flex items-center gap-2.5 px-2 mb-8">
        <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
          <FaCameraRetro />
        </div>
        <h1 className="text-base font-bold text-slate-900">PhotoGram</h1>
      </div>

      <nav className="space-y-1.5">
        <NavLink to="/" className={linkClass}>
          <FaCompass />
          <span>Explore</span>
        </NavLink>

        <NavLink to="/wishlist" className={linkClass}>
          <FaHeart />
          <span>Saved Pics</span>
        </NavLink>

        <NavLink to="/cart" className={linkClass}>
          <FaBagShopping />
          <span>Cart</span>
        </NavLink>

        <NavLink to="/manage" className={linkClass}>
          <FaCloudArrowUp />
          <span>Upload Pic</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default SideBar;
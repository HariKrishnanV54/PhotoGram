import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaCompass,
  FaHeart,
  FaBagShopping,
  FaDownload,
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
    <aside className="w-64 bg-white border-r border-slate-200/80 min-h-screen p-5 hidden md:flex flex-col justify-between shrink-0">
      <div>
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5 px-2 mb-8">
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center">
            <FaCameraRetro />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 leading-none">PixelVault</h1>
            <span className="text-[11px] text-slate-400">1080p Free • 4K Pro</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5">
          <NavLink to="/" className={linkClass}>
            <FaCompass />
            <span>Explore Feed</span>
          </NavLink>

          <NavLink to="/wishlist" className={linkClass}>
            <FaHeart />
            <span>Saved Pins</span>
          </NavLink>

          <NavLink to="/cart" className={linkClass}>
            <FaBagShopping />
            <span>4K Cart</span>
          </NavLink>

          <NavLink to="/orders" className={linkClass}>
            <FaDownload />
            <span>Downloads & Licenses</span>
          </NavLink>

          <NavLink to="/manage" className={linkClass}>
            <FaCloudArrowUp />
            <span>Creator Studio</span>
          </NavLink>
        </nav>
      </div>

      {/* Bottom Pro Note */}
      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
        <p className="text-xs font-bold text-slate-900">Freemium 4K Model</p>
        <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
          All 1080p wallpapers are free. Upgrade any pin to 4K RAW for commercial print rights.
        </p>
      </div>
    </aside>
  );
}

export default SideBar;
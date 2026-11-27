import React from "react";
import { FaMagnifyingGlass, FaBell } from "react-icons/fa6";

function Topbar() {
  return (
    <div className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
      {/* Search Bar */}
      <div className="relative w-80">
        <FaMagnifyingGlass className="absolute left-3 top-3 text-slate-400 text-sm" />
        <input
          type="text"
          placeholder="Search photos..."
          className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-100 text-sm outline-none"
        />
      </div>

      {/* Right Profile */}
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-lg border border-slate-200 text-slate-600">
          <FaBell />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
            HK
          </div>
          <span className="text-sm font-medium text-slate-800">Hari Krishnan</span>
        </div>
      </div>
    </div>
  );
}

export default Topbar;
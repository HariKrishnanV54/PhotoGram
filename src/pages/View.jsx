import React from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaBagShopping, FaDownload, FaArrowLeft, FaCheck } from "react-icons/fa6";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function View() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Left Sidebar */}
      <SideBar />

      {/* Right Main Area */}
      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          {/* Top Bar Actions */}
          <div className="flex items-center justify-between mb-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
            >
              <FaArrowLeft className="text-xs" />
              <span>Back to Feed</span>
            </Link>

            <button className="px-4 py-2 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer">
              <FaHeart />
              <span>Save Pin</span>
            </button>
          </div>

          {/* Main Pin Layout */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            {/* Image Preview */}
            <div className="bg-slate-100 p-4 flex items-center justify-center">
              <img
                src="https://i.pinimg.com/1200x/82/bd/8c/82bd8c580d65d10a4ee7e5d9ea5649f0.jpg"
                alt="Obsidian GT3"
                className="w-full max-h-[520px] object-cover rounded-xl"
              />
            </div>

            {/* Download & License Tiers */}
            <div className="p-8 flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium mb-3">
                  Automotive
                </span>

                <h1 className="text-2xl font-bold text-slate-900">Obsidian GT3</h1>
                <p className="text-xs text-slate-400 mt-1">Captured by Hari Krishnan • Kochi</p>

                <p className="text-sm text-slate-600 leading-relaxed mt-4">
                  High-contrast trackside capture in low ambient light. Download the standard 1080p wallpaper for free, or unlock the full 4K RAW/print license.
                </p>

                {/* Tier 1: Free 1080p */}
                <div className="mt-6 p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900">1080p Standard HD</h3>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                        FREE
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      1920 × 1080 px • Personal & wallpaper use
                    </p>
                  </div>

                  <button className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium flex items-center gap-1.5 shrink-0 cursor-pointer">
                    <FaDownload />
                    <span>Download Free</span>
                  </button>
                </div>

                {/* Tier 2: Paid 4K Master */}
                <div className="mt-4 p-4 rounded-2xl border-2 border-blue-600 bg-blue-50/30 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900">4K Ultra HD Master</h3>
                      <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold">
                        ₹1,200
                      </span>
                    </div>
                    <ul className="text-xs text-slate-600 mt-1.5 space-y-1">
                      <li className="flex items-center gap-1.5">
                        <FaCheck className="text-blue-600 text-[10px]" /> 6000 × 4000 px uncompressed print file
                      </li>
                      <li className="flex items-center gap-1.5">
                        <FaCheck className="text-blue-600 text-[10px]" /> Full commercial & editorial rights
                      </li>
                    </ul>
                  </div>

                  <button className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium flex items-center gap-1.5 shrink-0 cursor-pointer">
                    <FaBagShopping />
                    <span>Buy 4K</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default View;
import React from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaDownload, FaCloudArrowUp } from "react-icons/fa6";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function Home() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Left Sidebar */}
      <SideBar />

      {/* Right Main Area */}
      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Explore Feed</h1>
              <p className="text-sm text-slate-500">
                Free 1080p downloads • Upgrade to 4K master prints
              </p>
            </div>

            <Link
              to="/manage"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium flex items-center gap-2"
            >
              <FaCloudArrowUp />
              <span>Upload Pin</span>
            </Link>
          </div>

          {/* Category Pills */}
          <div className="flex gap-2 mb-6 overflow-x-auto">
            <button className="px-4 py-1.5 rounded-full bg-slate-900 text-white text-xs font-medium cursor-pointer">
              All
            </button>
            <button className="px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 text-xs font-medium hover:bg-slate-50 cursor-pointer">
              Automotive
            </button>
            <button className="px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 text-xs font-medium hover:bg-slate-50 cursor-pointer">
              Nature
            </button>
            <button className="px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 text-xs font-medium hover:bg-slate-50 cursor-pointer">
              Portraits
            </button>
            <button className="px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-600 text-xs font-medium hover:bg-slate-50 cursor-pointer">
              Minimalist
            </button>
          </div>

          {/* Pinterest-Style Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {/* Pin 1 (Tall) */}
            <div className="break-inside-avoid bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md transition-shadow group">
              <div className="relative">
                <Link to="/view/1">
                  <img
                    className="w-full h-80 object-cover cursor-pointer"
                    src="https://i.pinimg.com/1200x/82/bd/8c/82bd8c580d65d10a4ee7e5d9ea5649f0.jpg"
                    alt="Obsidian GT3"
                  />
                </Link>

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-[10px] font-semibold">
                  1080p Free • 4K Pro
                </span>

                <button
                  className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
                  title="Save Pin"
                >
                  <FaHeart className="text-[11px]" />
                  <span>Save</span>
                </button>
              </div>

              <div className="p-4 flex items-center justify-between gap-2">
                <div>
                  <Link to="/view/1" className="hover:text-blue-600">
                    <h3 className="text-sm font-bold text-slate-900">Obsidian GT3</h3>
                  </Link>
                  <p className="text-xs text-slate-400">Hari Krishnan</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                    title="Free 1080p Download"
                  >
                    <FaDownload className="text-[11px]" />
                    <span>1080p</span>
                  </button>

                  <Link
                    to="/view/1"
                    className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium"
                  >
                    4K ₹1,200
                  </Link>
                </div>
              </div>
            </div>

            {/* Pin 2 (Medium) */}
            <div className="break-inside-avoid bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md transition-shadow group">
              <div className="relative">
                <Link to="/view/2">
                  <img
                    className="w-full h-56 object-cover cursor-pointer"
                    src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                    alt="Monsoon Mist"
                  />
                </Link>

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-[10px] font-semibold">
                  1080p Free • 4K Pro
                </span>

                <button
                  className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
                  title="Save Pin"
                >
                  <FaHeart className="text-[11px]" />
                  <span>Save</span>
                </button>
              </div>

              <div className="p-4 flex items-center justify-between gap-2">
                <div>
                  <Link to="/view/2" className="hover:text-blue-600">
                    <h3 className="text-sm font-bold text-slate-900">Monsoon Mist</h3>
                  </Link>
                  <p className="text-xs text-slate-400">Aarav Menon</p>
                </div>

                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer">
                    <FaDownload className="text-[11px]" />
                    <span>1080p</span>
                  </button>

                  <Link
                    to="/view/2"
                    className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium"
                  >
                    4K ₹950
                  </Link>
                </div>
              </div>
            </div>

            {/* Pin 3 (Extra Tall Portrait) */}
            <div className="break-inside-avoid bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md transition-shadow group">
              <div className="relative">
                <Link to="/view/3">
                  <img
                    className="w-full h-96 object-cover cursor-pointer"
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                    alt="Chiaroscuro Noir"
                  />
                </Link>

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-[10px] font-semibold">
                  1080p Free • 4K Pro
                </span>

                <button
                  className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
                  title="Save Pin"
                >
                  <FaHeart className="text-[11px]" />
                  <span>Save</span>
                </button>
              </div>

              <div className="p-4 flex items-center justify-between gap-2">
                <div>
                  <Link to="/view/3" className="hover:text-blue-600">
                    <h3 className="text-sm font-bold text-slate-900">Chiaroscuro Noir</h3>
                  </Link>
                  <p className="text-xs text-slate-400">Elena Vance</p>
                </div>

                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer">
                    <FaDownload className="text-[11px]" />
                    <span>1080p</span>
                  </button>

                  <Link
                    to="/view/3"
                    className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium"
                  >
                    4K ₹1,500
                  </Link>
                </div>
              </div>
            </div>

            {/* Pin 4 (Medium) */}
            <div className="break-inside-avoid bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md transition-shadow group">
              <div className="relative">
                <Link to="/view/4">
                  <img
                    className="w-full h-64 object-cover cursor-pointer"
                    src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
                    alt="Brutalist Geometry"
                  />
                </Link>

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-[10px] font-semibold">
                  1080p Free • 4K Pro
                </span>

                <button
                  className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <FaHeart className="text-[11px]" />
                  <span>Save</span>
                </button>
              </div>

              <div className="p-4 flex items-center justify-between gap-2">
                <div>
                  <Link to="/view/4" className="hover:text-blue-600">
                    <h3 className="text-sm font-bold text-slate-900">Brutalist Geometry</h3>
                  </Link>
                  <p className="text-xs text-slate-400">Kiran Das</p>
                </div>

                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer">
                    <FaDownload className="text-[11px]" />
                    <span>1080p</span>
                  </button>

                  <Link
                    to="/view/4"
                    className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium"
                  >
                    4K ₹850
                  </Link>
                </div>
              </div>
            </div>

            {/* Pin 5 (Tall) */}
            <div className="break-inside-avoid bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md transition-shadow group">
              <div className="relative">
                <Link to="/view/5">
                  <img
                    className="w-full h-80 object-cover cursor-pointer"
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
                    alt="Harbor Dawn"
                  />
                </Link>

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-[10px] font-semibold">
                  1080p Free • 4K Pro
                </span>

                <button
                  className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <FaHeart className="text-[11px]" />
                  <span>Save</span>
                </button>
              </div>

              <div className="p-4 flex items-center justify-between gap-2">
                <div>
                  <Link to="/view/5" className="hover:text-blue-600">
                    <h3 className="text-sm font-bold text-slate-900">Harbor Dawn</h3>
                  </Link>
                  <p className="text-xs text-slate-400">Nikhil Varma</p>
                </div>

                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer">
                    <FaDownload className="text-[11px]" />
                    <span>1080p</span>
                  </button>

                  <Link
                    to="/view/5"
                    className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium"
                  >
                    4K ₹1,100
                  </Link>
                </div>
              </div>
            </div>

            {/* Pin 6 (Compact) */}
            <div className="break-inside-avoid bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md transition-shadow group">
              <div className="relative">
                <Link to="/view/6">
                  <img
                    className="w-full h-52 object-cover cursor-pointer"
                    src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
                    alt="Alpine Ridge"
                  />
                </Link>

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 text-white text-[10px] font-semibold">
                  1080p Free • 4K Pro
                </span>

                <button
                  className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <FaHeart className="text-[11px]" />
                  <span>Save</span>
                </button>
              </div>

              <div className="p-4 flex items-center justify-between gap-2">
                <div>
                  <Link to="/view/6" className="hover:text-blue-600">
                    <h3 className="text-sm font-bold text-slate-900">Alpine Ridge</h3>
                  </Link>
                  <p className="text-xs text-slate-400">Meera Nair</p>
                </div>

                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium flex items-center gap-1.5 cursor-pointer">
                    <FaDownload className="text-[11px]" />
                    <span>1080p</span>
                  </button>

                  <Link
                    to="/view/6"
                    className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium"
                  >
                    4K ₹1,350
                  </Link>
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

export default Home;
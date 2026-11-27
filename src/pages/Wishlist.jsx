import React from "react";
import { FaHeart, FaBagShopping } from "react-icons/fa6";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function Wishlist() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Left Sidebar */}
      <SideBar />

      {/* Right Main Area */}
      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          <div className="mb-6 flex flex-col gap-4">
            {/* Left Title & Count */}
            <div>
              <h1 className="font-bold text-3xl text-slate-900">Saved Wishlist</h1>
              <p className="text-sm text-slate-500 mt-1">
                Your Saved Photographs (3 items)
              </p>
            </div>

            {/* Action Buttons Aligned Left */}
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs cursor-pointer">
                Move All to Cart
              </button>
              <button className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-blue-50 text-xs font-medium cursor-pointer">
                Clear Wishlist
              </button>
            </div>
          </div>

          {/* Minimal 3-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md transition-shadow">
              <div className="relative">
                <img
                  className="w-full h-56 object-cover"
                  src="https://i.pinimg.com/1200x/82/bd/8c/82bd8c580d65d10a4ee7e5d9ea5649f0.jpg"
                  alt="Obsidian GT3"
                />
                <button
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-rose-500 hover:bg-rose-50 flex items-center justify-center shadow-xs cursor-pointer"
                  title="Remove from Wishlist"
                >
                  <FaHeart className="text-xs text-rose-500" />
                </button>
              </div>

              <div className="p-4">
                <h3 className="text-base font-bold text-slate-900">Obsidian GT3</h3>
                <p className="text-xs text-slate-400 mt-0.5">Hari Krishnan • Kochi</p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-base font-bold text-slate-900">₹1,200</span>
                  <button className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer">
                    <FaBagShopping />
                    <span>Move to Cart</span>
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

export default Wishlist;
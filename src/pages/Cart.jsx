import React from "react";
import { Link } from "react-router-dom";
import { FaTrash, FaArrowLeft } from "react-icons/fa6";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function Cart() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">4K Master Cart</h1>
              <p className="text-sm text-slate-500">Uncompressed 6000 × 4000 px commercial licenses</p>
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
            >
              <FaArrowLeft className="text-xs" />
              <span>Back to Feed</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {/* Item 1 */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-center justify-between gap-4 shadow-xs">
                <div className="flex items-center gap-4">
                  <img
                    src="https://i.pinimg.com/1200x/82/bd/8c/82bd8c580d65d10a4ee7e5d9ea5649f0.jpg"
                    alt="Obsidian GT3"
                    className="w-20 h-20 object-cover rounded-xl"
                  />
                  <div>
                    <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold">
                      4K PRO LICENSE
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-1">Obsidian GT3</h3>
                    <p className="text-xs text-slate-400">Hari Krishnan • 6000 × 4000 px</p>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <span className="text-base font-bold text-slate-900">₹1,200</span>
                  <button className="text-slate-400 hover:text-rose-500 cursor-pointer">
                    <FaTrash className="text-sm" />
                  </button>
                </div>
              </div>

              {/* Item 2 */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-4 flex items-center justify-between gap-4 shadow-xs">
                <div className="flex items-center gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                    alt="Monsoon Mist"
                    className="w-20 h-20 object-cover rounded-xl"
                  />
                  <div>
                    <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold">
                      4K PRO LICENSE
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-1">Monsoon Mist</h3>
                    <p className="text-xs text-slate-400">Aarav Menon • 6000 × 4000 px</p>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <span className="text-base font-bold text-slate-900">₹950</span>
                  <button className="text-slate-400 hover:text-rose-500 cursor-pointer">
                    <FaTrash className="text-sm" />
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button className="px-4 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-medium cursor-pointer">
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Summary Card */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs h-fit">
              <h2 className="text-base font-bold text-slate-900 mb-4">License Summary</h2>

              <div className="space-y-3 text-sm text-slate-500 pb-4 border-b border-slate-100">
                <div className="flex justify-between">
                  <span>4K Masters (2 files)</span>
                  <span className="font-medium text-slate-900">₹2,150</span>
                </div>
                <div className="flex justify-between">
                  <span>1080p Standard Copies</span>
                  <span className="font-medium text-emerald-600">Free</span>
                </div>
              </div>

              <div className="flex justify-between items-center py-4 text-base font-bold text-slate-900">
                <span>Total</span>
                <span>₹2,150</span>
              </div>

              <button className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium cursor-pointer">
                Unlock 4K Downloads
              </button>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default Cart;
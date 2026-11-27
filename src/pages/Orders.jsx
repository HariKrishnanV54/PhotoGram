import React from "react";
import { FaDownload, FaCircleCheck } from "react-icons/fa6";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function Orders() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-900">Downloads & Licenses</h1>
            <p className="text-sm text-slate-500">Your free 1080p downloads and unlocked 4K masters</p>
          </div>

          <div className="space-y-4">
            {/* Paid 4K License */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-6 text-xs">
                  <div>
                    <p className="text-slate-400">License ID</p>
                    <p className="font-bold text-slate-900 mt-0.5">#PV-4K-1042</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Date</p>
                    <p className="font-medium text-slate-700 mt-0.5">27 Nov 2026</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Paid</p>
                    <p className="font-bold text-slate-900 mt-0.5">₹1,200</p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium flex items-center gap-1.5">
                  <FaCircleCheck />
                  <span>4K Commercial License</span>
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src="https://i.pinimg.com/1200x/82/bd/8c/82bd8c580d65d10a4ee7e5d9ea5649f0.jpg"
                    alt="Obsidian GT3"
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Obsidian GT3</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Hari Krishnan • 6000 × 4000 px RAW</p>
                  </div>
                </div>

                <button className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer">
                  <FaDownload />
                  <span>Download 4K</span>
                </button>
              </div>
            </div>

            {/* Free 1080p Download */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-6 text-xs">
                  <div>
                    <p className="text-slate-400">Download ID</p>
                    <p className="font-bold text-slate-900 mt-0.5">#PV-HD-881</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Date</p>
                    <p className="font-medium text-slate-700 mt-0.5">26 Nov 2026</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Tier</p>
                    <p className="font-bold text-emerald-600 mt-0.5">Free (₹0)</p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-medium">
                  1080p Personal
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
                    alt="Brutalist Geometry"
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Brutalist Geometry</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Kiran Das • 1920 × 1080 px HD</p>
                  </div>
                </div>

                <button className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer">
                  <FaDownload />
                  <span>Download 1080p</span>
                </button>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default Orders;
import React from "react";
import { FaCloudArrowUp, FaTrash, FaPenToSquare } from "react-icons/fa6";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function ManageStore() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-900">Creator Studio</h1>
            <p className="text-sm text-slate-500">Publish pins (1080p auto-shared free, set your 4K master price)</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs h-fit">
              <h2 className="text-base font-bold text-slate-900 mb-4">Upload New Pin</h2>

              <form className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Pin Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Alpine Ridge"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
                    <select className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-blue-600">
                      <option>Automotive</option>
                      <option>Nature</option>
                      <option>Portraits</option>
                      <option>Minimalist</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">4K License Price (₹)</label>
                    <input
                      type="number"
                      placeholder="1200"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Image URL</label>
                  <input
                    type="text"
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>

                <button
                  type="button"
                  className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FaCloudArrowUp />
                  <span>Publish Pin</span>
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
              <div className="p-4 border-b border-slate-100">
                <h2 className="text-base font-bold text-slate-900">Published Pins (2)</h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-500">
                      <th className="py-3 px-4">Pin</th>
                      <th className="py-3 px-4">1080p</th>
                      <th className="py-3 px-4">4K Price</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    <tr className="hover:bg-slate-50">
                      <td className="py-3 px-4 flex items-center gap-3">
                        <img
                          src="https://i.pinimg.com/1200x/82/bd/8c/82bd8c580d65d10a4ee7e5d9ea5649f0.jpg"
                          alt="Obsidian GT3"
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                        <span className="font-bold text-slate-900">Obsidian GT3</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-semibold">
                          Free
                        </span>
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900">₹1,200</td>
                      <td className="py-3 px-4 text-right space-x-3">
                        <button className="text-slate-400 hover:text-blue-600 cursor-pointer">
                          <FaPenToSquare />
                        </button>
                        <button className="text-slate-400 hover:text-rose-500 cursor-pointer">
                          <FaTrash />
                        </button>
                      </td>
                    </tr>

                    <tr className="hover:bg-slate-50">
                      <td className="py-3 px-4 flex items-center gap-3">
                        <img
                          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                          alt="Monsoon Mist"
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                        <span className="font-bold text-slate-900">Monsoon Mist</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-semibold">
                          Free
                        </span>
                      </td>
                      <td className="py-3 px-4 font-bold text-slate-900">₹950</td>
                      <td className="py-3 px-4 text-right space-x-3">
                        <button className="text-slate-400 hover:text-blue-600 cursor-pointer">
                          <FaPenToSquare />
                        </button>
                        <button className="text-slate-400 hover:text-rose-500 cursor-pointer">
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default ManageStore;
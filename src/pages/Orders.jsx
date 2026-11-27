import React, { useState } from "react";
import { FaDownload } from "react-icons/fa6";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function Orders() {
  const [downloads] = useState(
    JSON.parse(sessionStorage.getItem("downloads")) || []
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          <h1 className="text-2xl font-bold text-slate-900 mb-6">
            Downloads & Licenses
          </h1>

          {downloads.length === 0 ? (
            <div className="bg-white rounded-2xl border p-10 text-center">
              <p className="text-sm text-slate-500">No downloads yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {downloads.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border p-4 flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-14 h-14 rounded-xl object-cover"
                    />
                    <div>
                      <h3 className="text-sm font-bold">{item.title}</h3>
                      <p className="text-xs text-slate-500">
                        {item.tier} • {item.paid === 0 ? "Free" : `₹${item.paid}`}
                      </p>
                    </div>
                  </div>

                  <a
                    href={item.image}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs flex items-center gap-1.5"
                  >
                    <FaDownload />
                    <span>Open Image</span>
                  </a>
                </div>
              ))}
            </div>
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default Orders;
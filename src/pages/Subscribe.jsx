import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCrown, FaCheck } from "react-icons/fa6";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function Subscribe() {
  const navigate = useNavigate();
  const [billingPlan, setBillingPlan] = useState("monthly");
  const [isSubscribed, setIsSubscribed] = useState(
    () => sessionStorage.getItem("isPro") === "true"
  );

  const handleActivate = () => {
    sessionStorage.setItem("isPro", "true");
    setIsSubscribed(true);
    alert("4K Pro Subscription activated! All 4K downloads are unlocked.");
    navigate("/");
  };

  const handleCancelPro = () => {
    sessionStorage.removeItem("isPro");
    setIsSubscribed(false);
    alert("4K Pro Subscription cancelled. Switched back to Free tier.");
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1 flex items-center justify-center">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                <FaCrown className="text-lg" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">PhotoGram 4K Pro</h1>
                <p className="text-xs text-slate-500">
                  Unlock unlimited Ultra-HD 4K downloads across all collections
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setBillingPlan("monthly")}
                className={`p-4 rounded-xl border-2 text-left cursor-pointer ${
                  billingPlan === "monthly"
                    ? "border-blue-600 bg-blue-50/40"
                    : "border-slate-200"
                }`}
              >
                <p className="text-xs font-bold text-slate-500">Monthly</p>
                <p className="text-xl font-bold text-slate-900 mt-1">₹299</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Billed every month</p>
              </button>

              <button
                onClick={() => setBillingPlan("yearly")}
                className={`p-4 rounded-xl border-2 text-left cursor-pointer ${
                  billingPlan === "yearly"
                    ? "border-blue-600 bg-blue-50/40"
                    : "border-slate-200"
                }`}
              >
                <p className="text-xs font-bold text-blue-600">Yearly • Save 44%</p>
                <p className="text-xl font-bold text-slate-900 mt-1">₹1,999</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Billed once a year</p>
              </button>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-600 border-t border-b border-slate-100 py-4">
              <li className="flex items-center gap-2">
                <FaCheck className="text-blue-600" />
                <span>Unlimited 4K original-resolution image downloads</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCheck className="text-blue-600" />
                <span>Commercial & archival print license included</span>
              </li>
              <li className="flex items-center gap-2">
                <FaCheck className="text-blue-600" />
                <span>Instant access to every newly uploaded category</span>
              </li>
            </ul>

            {isSubscribed ? (
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-center text-xs font-bold text-amber-800">
                  Your 4K Pro Subscription is Active!
                </div>
                <button
                  onClick={handleCancelPro}
                  className="w-full py-2.5 rounded-xl bg-white hover:bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold cursor-pointer"
                >
                  Cancel Pro Subscription
                </button>
              </div>
            ) : (
              <button
                onClick={handleActivate}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium cursor-pointer"
              >
                Subscribe Now ({billingPlan === "monthly" ? "₹299/mo" : "₹1,999/yr"})
              </button>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default Subscribe;
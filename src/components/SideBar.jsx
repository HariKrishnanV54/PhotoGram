import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  FaCameraRetro,
  FaCompass,
  FaHeart,
  FaCloudArrowUp,
  FaCrown,
  FaLayerGroup,
} from "react-icons/fa6";
import { filterByCategory } from "../redux/slice/ImgSlice";

function SideBar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const wishlist = useSelector((state) => state.wishlistReducer);
  const { selectedCategory } = useSelector((state) => state.images);
  const isSubscribed = sessionStorage.getItem("isPro") === "true";

  const navItems = [
    { path: "/", label: "Explore", icon: <FaCompass /> },
    {
      path: "/wishlist",
      label: "Saved Pics",
      icon: <FaHeart />,
      badge: wishlist.length > 0 ? wishlist.length : null,
    },
    { path: "/manage", label: "Upload Pic", icon: <FaCloudArrowUp /> },
  ];

  const collections = ["Automotive", "Nature", "Portraits", "Minimalist"];

  const handleCollectionClick = (cat) => {
    dispatch(filterByCategory(cat));
    if (pathname !== "/") {
      navigate("/");
    }
  };

  return (
    <aside className="w-64 shrink-0 sticky top-0 h-screen bg-white border-r border-slate-200/80 p-4 flex flex-col justify-between">
      <div className="space-y-6">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => dispatch(filterByCategory("All"))}
          className="flex items-center gap-2.5 text-lg font-bold text-slate-900 px-2 pt-1"
        >
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
            <FaCameraRetro className="text-sm" />
          </div>
          <span>
            Photo<span className="text-blue-600">Gram</span>
          </span>
        </Link>

        {/* Primary Menu */}
        <div>
          <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Menu
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-blue-600 text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>

                  {item.badge && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-rose-100 text-rose-600"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Quick Collections */}
        <div>
          <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Collections
          </p>
          <div className="space-y-1">
            {collections.map((cat) => {
              const isCatActive = pathname === "/" && selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCollectionClick(cat)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    isCatActive
                      ? "bg-slate-900 text-white"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <FaLayerGroup className="text-[11px] opacity-70" />
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Square 4K Pro Subscription Card */}
      <Link
        to="/subscribe"
        className={`p-4 rounded-2xl border transition-all block ${
          isSubscribed
            ? "bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200"
            : pathname === "/subscribe"
            ? "bg-blue-600 border-blue-600 text-white"
            : "bg-gradient-to-br from-slate-900 to-slate-800 border-slate-800 text-white hover:shadow-md"
        }`}
      >
        <div className="flex items-center justify-between mb-2.5">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              isSubscribed
                ? "bg-amber-200/80 text-amber-700"
                : "bg-amber-400/20 text-amber-400"
            }`}
          >
            <FaCrown />
          </div>
          {isSubscribed && (
            <span className="px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-900 text-[10px] font-bold uppercase">
              PRO
            </span>
          )}
        </div>

        <h4
          className={`text-sm font-bold ${
            isSubscribed ? "text-slate-900" : "text-white"
          }`}
        >
          {isSubscribed ? "4K Pro Active" : "Upgrade to 4K Pro"}
        </h4>
        <p
          className={`text-xs mt-1 leading-relaxed ${
            isSubscribed ? "text-slate-600" : "text-slate-300"
          }`}
        >
          {isSubscribed
            ? "Unlimited 4K Ultra-HD downloads unlocked."
            : "Unlock unlimited 4K downloads starting at ₹299."}
        </p>

        <span
          className={`mt-3 block w-full text-center py-2 rounded-xl text-xs font-semibold ${
            isSubscribed
              ? "bg-amber-200/80 text-amber-900"
              : pathname === "/subscribe"
              ? "bg-white text-blue-600"
              : "bg-blue-600 hover:bg-blue-500 text-white"
          }`}
        >
          {isSubscribed ? "View Plan" : "Get Subscription"}
        </span>
      </Link>
    </aside>
  );
}

export default SideBar;
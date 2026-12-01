import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaMagnifyingGlass, FaHeart, FaBagShopping } from "react-icons/fa6";
import { searchImages } from "../redux/slice/ImgSlice";

function TopBar() {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlistReducer);
  const cart = useSelector((state) => state.cartReducer);

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between gap-4 sticky top-0 z-10">
      <div className="relative flex-1 max-w-md">
        <FaMagnifyingGlass className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
        <input
          type="text"
          onChange={(e) => dispatch(searchImages(e.target.value))}
          placeholder="Search pics..."
          className="w-full pl-9 pr-4 py-2 rounded-full bg-slate-100 text-xs text-slate-800 focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-3">
        <Link
          to="/wishlist"
          className="px-3 py-2 rounded-full bg-slate-100 text-slate-700 text-xs font-medium flex items-center gap-1.5"
          title="Saved Pics"
        >
          <FaHeart className="text-rose-500" />
          <span>{wishlist.length}</span>
        </Link>

        <Link
          to="/cart"
          className="px-3.5 py-2 rounded-full bg-slate-900 text-white text-xs font-medium flex items-center gap-2"
        >
          <FaBagShopping />
          <span>4K Cart ({cart.length})</span>
        </Link>
      </div>
    </header>
  );
}

export default TopBar;
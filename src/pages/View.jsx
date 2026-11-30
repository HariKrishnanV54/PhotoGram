import React from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FaHeart, FaBagShopping, FaDownload, FaArrowLeft } from "react-icons/fa6";
import { addToWishlist } from "../redux/WishListSlice";
import { addToCart } from "../redux/CartSlice";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function View() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { allImages } = useSelector((state) => state.images);
  const wishlist = useSelector((state) => state.wishlistReducer);
  const cart = useSelector((state) => state.cartReducer);

  const pic = allImages.find((item) => item.id == id) || allImages[0];

  const handleSave = () => {
    const exists = wishlist.find((item) => item.id === pic.id);
    if (exists) {
      alert("Already in Saved Pics!");
    } else {
      dispatch(addToWishlist(pic));
      alert("Saved to Saved Pics!");
    }
  };

  const handleCart = () => {
    const exists = cart.find((item) => item.id === pic.id);
    dispatch(addToCart(pic));
    alert(exists ? "4K quantity updated in Cart!" : "Added 4K to Cart!");
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-500 mb-6">
            <FaArrowLeft />
            <span>Back to Explore</span>
          </Link>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            <div className="bg-slate-100 p-4 flex items-center justify-center">
              <img
                src={pic.image}
                alt={pic.title}
                className="w-full max-h-[460px] object-cover rounded-xl"
              />
            </div>

            <div className="p-8 flex flex-col justify-between">
              <div>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-xs font-medium">
                  {pic.category}
                </span>
                <h1 className="text-2xl font-bold text-slate-900 mt-3">{pic.title}</h1>
                <p className="text-xs text-slate-400 mt-1">
                  {pic.photographer} • {pic.location}
                </p>
                <p className="text-sm text-slate-600 mt-4">{pic.description}</p>

                {/* Free 1080p Box */}
                <div className="mt-6 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold">1080p HD (Free)</h3>
                    <p className="text-xs text-slate-500">Personal wallpaper use</p>
                  </div>
                  <a
                    href={pic.image}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium flex items-center gap-1.5"
                  >
                    <FaDownload />
                    <span>Free 1080p</span>
                  </a>
                </div>

                {/* Paid 4K Box */}
                <div className="mt-3 p-4 rounded-xl border-2 border-blue-600 bg-blue-50/30 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold">4K Quality (₹{pic.price4K})</h3>
                    <p className="text-xs text-slate-500">{pic.resolution} • High resolution</p>
                  </div>
                  <button
                    onClick={handleCart}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                  >
                    <FaBagShopping />
                    <span>Buy 4K</span>
                  </button>
                </div>
              </div>

              <div className="mt-6">
                <button
                  onClick={handleSave}
                  className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-medium flex items-center gap-2 cursor-pointer"
                >
                  <FaHeart className="text-rose-500" />
                  <span>Save Pic</span>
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

export default View;
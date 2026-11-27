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

  const pin = allImages.find((item) => item.id == id) || allImages[0];

  const handleSave = () => {
    const exists = wishlist.find((item) => item.id === pin.id);
    if (exists) {
      alert("Already in Saved Pins!");
    } else {
      dispatch(addToWishlist(pin));
      alert("Saved to Wishlist!");
    }
  };

  const handleCart = () => {
    const exists = cart.find((item) => item.id === pin.id);
    dispatch(addToCart(pin));
    alert(exists ? "4K license quantity updated!" : "Added 4K Master to Cart!");
  };

  const handleFree1080p = () => {
    const oldList = JSON.parse(sessionStorage.getItem("downloads")) || [];
    const newItem = { ...pin, tier: "1080p Free", paid: 0 };
    sessionStorage.setItem("downloads", JSON.stringify([newItem, ...oldList]));
    alert(`Downloaded ${pin.title} (1080p Free)!`);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-500 mb-6">
            <FaArrowLeft />
            <span>Back to Feed</span>
          </Link>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            <div className="bg-slate-100 p-4 flex items-center justify-center">
              <img
                src={pin.image}
                alt={pin.title}
                className="w-full max-h-[460px] object-cover rounded-xl"
              />
            </div>

            <div className="p-8 flex flex-col justify-between">
              <div>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-xs font-medium">
                  {pin.category}
                </span>
                <h1 className="text-2xl font-bold text-slate-900 mt-3">{pin.title}</h1>
                <p className="text-xs text-slate-400 mt-1">
                  {pin.photographer} • {pin.location}
                </p>
                <p className="text-sm text-slate-600 mt-4">{pin.description}</p>

                {/* Free 1080p Box */}
                <div className="mt-6 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold">1080p HD (Free)</h3>
                    <p className="text-xs text-slate-500">Personal wallpaper use</p>
                  </div>
                  <button
                    onClick={handleFree1080p}
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                  >
                    <FaDownload />
                    <span>Free 1080p</span>
                  </button>
                </div>

                {/* Paid 4K Box */}
                <div className="mt-3 p-4 rounded-xl border-2 border-blue-600 bg-blue-50/30 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold">4K Master (₹{pin.price4K})</h3>
                    <p className="text-xs text-slate-500">{pin.resolution} • Commercial print</p>
                  </div>
                  <button
                    onClick={handleCart}
                    className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                  >
                    <FaBagShopping />
                    <span>Buy 4K</span>
                  </button>
                </div>
              </div>

              <div className="mt-6">
                <button
                  onClick={handleSave}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-medium flex items-center gap-2 cursor-pointer"
                >
                  <FaHeart className="text-rose-500" />
                  <span>Save Pin</span>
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
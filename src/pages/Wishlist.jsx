import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FaTrash, FaBagShopping } from "react-icons/fa6";
import { removeWishlistItem, clearWishlist } from "../redux/WishListSlice";
import { addToCart } from "../redux/CartSlice";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function Wishlist() {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlistReducer);

  const handleMoveToCart = (pic) => {
    dispatch(addToCart(pic));
    dispatch(removeWishlistItem(pic.id));
    alert("Moved 4K pic to Cart!");
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          <h1 className="text-2xl font-bold text-slate-900 mb-6">Saved Pics</h1>

          {wishlist.length === 0 ? (
            <div className="bg-white rounded-2xl border p-10 text-center">
              <p className="text-sm text-slate-500 mb-4">No saved pics yet.</p>
              <Link to="/" className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs">
                Explore Pics
              </Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {wishlist.map((pic) => (
                  <div key={pic.id} className="bg-white rounded-2xl border overflow-hidden">
                    <Link to={`/view/${pic.id}`}>
                      <img src={pic.image} alt={pic.title} className="w-full h-52 object-cover" />
                    </Link>
                    <div className="p-4">
                      <h3 className="text-sm font-bold">{pic.title}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">4K ₹{pic.price4K}</p>

                      <div className="mt-4 flex items-center gap-2">
                        <button
                          onClick={() => handleMoveToCart(pic)}
                          className="px-3 py-2 rounded-xl bg-blue-600 text-white text-xs flex items-center gap-1.5 cursor-pointer"
                        >
                          <FaBagShopping />
                          <span>Buy 4K</span>
                        </button>
                        <button
                          onClick={() => dispatch(removeWishlistItem(pic.id))}
                          className="px-3 py-2 rounded-xl border text-slate-500 text-xs cursor-pointer"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <button
                  onClick={() => dispatch(clearWishlist())}
                  className="px-4 py-2 rounded-xl bg-white border text-xs font-medium cursor-pointer"
                >
                  Clear All
                </button>
              </div>
            </>
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default Wishlist;
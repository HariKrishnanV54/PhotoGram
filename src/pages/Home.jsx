import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FaHeart, FaDownload, FaCloudArrowUp } from "react-icons/fa6";
import { filterByCategory } from "../redux/ImgSlice";
import { addToWishlist } from "../redux/WishListSlice";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function Home() {
  const dispatch = useDispatch();
  const { filteredImages, selectedCategory } = useSelector((state) => state.images);
  const wishlist = useSelector((state) => state.wishlistReducer);

  const [currentPage, setCurrentPage] = useState(1);
  const pinsPerPage = 6;
  const totalPages = Math.ceil(filteredImages.length / pinsPerPage);
  const currentPins = filteredImages.slice(
    (currentPage - 1) * pinsPerPage,
    currentPage * pinsPerPage
  );

  const categories = ["All", "Automotive", "Nature", "Portraits", "Minimalist"];

  const handleSave = (pin) => {
    const exists = wishlist.find((item) => item.id === pin.id);
    if (exists) {
      alert("Already saved!");
    } else {
      dispatch(addToWishlist(pin));
      alert("Pin saved!");
    }
  };

  const handleFree1080p = (pin) => {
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
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Explore Feed</h1>
              <p className="text-sm text-slate-500">Free 1080p downloads • Paid 4K masters</p>
            </div>

            <Link
              to="/manage"
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium flex items-center gap-2"
            >
              <FaCloudArrowUp />
              <span>Upload Pin</span>
            </Link>
          </div>

          {/* Category Buttons */}
          <div className="flex gap-2 mb-6 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  dispatch(filterByCategory(cat));
                  setCurrentPage(1);
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-slate-900 text-white"
                    : "bg-white border border-slate-200 text-slate-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Pinterest Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {currentPins.map((pin) => (
              <div
                key={pin.id}
                className="break-inside-avoid bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
              >
                <div className="relative">
                  <Link to={`/view/${pin.id}`}>
                    <img
                      src={pin.image}
                      alt={pin.title}
                      className="w-full h-64 object-cover cursor-pointer"
                    />
                  </Link>

                  <button
                    onClick={() => handleSave(pin)}
                    className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-rose-500 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <FaHeart />
                    <span>Save</span>
                  </button>
                </div>

                <div className="p-4 flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{pin.title}</h3>
                    <p className="text-xs text-slate-400">{pin.photographer}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleFree1080p(pin)}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <FaDownload />
                      <span>1080p</span>
                    </button>

                    <Link
                      to={`/view/${pin.id}`}
                      className="px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-medium"
                    >
                      4K ₹{pin.price4K}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Simple Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1.5 rounded-lg bg-white border text-xs disabled:opacity-40 cursor-pointer"
              >
                Prev
              </button>
              <span className="text-xs font-bold">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 rounded-lg bg-white border text-xs disabled:opacity-40 cursor-pointer"
              >
                Next
              </button>
            </div>
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default Home;
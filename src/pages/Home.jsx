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
  const picsPerPage = 6;
  const totalPages = Math.ceil(filteredImages.length / picsPerPage);
  const currentPics = filteredImages.slice(
    (currentPage - 1) * picsPerPage,
    currentPage * picsPerPage
  );

  const categories = ["All", "Automotive", "Nature", "Portraits", "Minimalist"];

  const handleSave = (pic) => {
    const exists = wishlist.find((item) => item.id === pic.id);
    if (exists) {
      alert("Already saved!");
    } else {
      dispatch(addToWishlist(pic));
      alert("Pic saved!");
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Explore</h1>
              <p className="text-sm text-slate-500">Free 1080p downloads • Paid 4K quality</p>
            </div>

            <Link
              to="/manage"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium flex items-center gap-2"
            >
              <FaCloudArrowUp />
              <span>Upload Pic</span>
            </Link>
          </div>

          {/* Category Pills */}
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

          {/* Masonry Grid */}
          {currentPics.length === 0 ? (
            <div className="bg-white rounded-2xl border p-10 text-center">
              <p className="text-sm text-slate-500">No pics found.</p>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {currentPics.map((pic, index) => (
                <div
                  key={pic.id}
                  className="break-inside-avoid bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
                >
                  <div className="relative">
                    <Link to={`/view/${pic.id}`}>
                      <img
                        src={pic.image}
                        alt={pic.title}
                        className={`w-full object-cover cursor-pointer ${
                          index % 3 === 0 ? "h-80" : index % 3 === 1 ? "h-56" : "h-72"
                        }`}
                      />
                    </Link>

                    <button
                      onClick={() => handleSave(pic)}
                      className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <FaHeart />
                      <span>Save</span>
                    </button>
                  </div>

                  <div className="p-4 flex items-center justify-between gap-2">
                    <div>
                      <Link to={`/view/${pic.id}`} className="hover:text-blue-600">
                        <h3 className="text-sm font-bold text-slate-900">{pic.title}</h3>
                      </Link>
                      <p className="text-xs text-slate-400">{pic.photographer}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={pic.image}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium flex items-center gap-1"
                      >
                        <FaDownload />
                        <span>1080p</span>
                      </a>

                      <Link
                        to={`/view/${pic.id}`}
                        className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium"
                      >
                        4K ₹{pic.price4K}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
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
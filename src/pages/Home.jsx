import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FaHeart, FaDownload, FaCloudArrowUp, FaCrown } from "react-icons/fa6";
import { fetchImages, filterByCategory } from "../redux/slice/ImgSlice";
import { addToWishlist } from "../redux/slice/WishListSlice";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function Home() {
  const dispatch = useDispatch();
  const { allImages, filteredImages, selectedCategory, loading } = useSelector(
    (state) => state.images
  );
  const wishlist = useSelector((state) => state.wishlistReducer);

  const [currentPage, setCurrentPage] = useState(1);
  const isSubscribed = sessionStorage.getItem("isPro") === "true";

  const picsPerPage = 6;
  const totalPages = Math.ceil(filteredImages.length / picsPerPage);
  const currentPics = filteredImages.slice(
    (currentPage - 1) * picsPerPage,
    currentPage * picsPerPage
  );

  const categories = [
    "All",
    ...new Set([
      "Automotive",
      "Nature",
      "Portraits",
      "Minimalist",
      ...allImages.map((pic) => pic.category).filter(Boolean),
    ]),
  ];

  useEffect(() => {
    if (allImages.length === 0) {
      dispatch(fetchImages());
    }
  }, [dispatch, allImages.length]);

  const handleSave = (pic) => {
    const exists = wishlist.find((item) => item.id === pic.id);
    if (exists) {
      alert("Already saved!");
    } else {
      dispatch(addToWishlist(pic));
      alert("Pic saved!");
    }
  };

  const handleDownload = async (pic, suffix) => {
    const triggerLink = (href) => {
      const link = document.createElement("a");
      link.href = href;
      link.download = `${pic.title}-${suffix}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };

    if (pic.image.startsWith("data:")) {
      triggerLink(pic.image);
      return;
    }

    const cleanUrl = pic.image.replace(/^https?:\/\//, "");
    const jpegProxyUrl = `https://wsrv.nl/?url=${encodeURIComponent(cleanUrl)}&output=jpg&q=95`;

    try {
      const response = await fetch(jpegProxyUrl);
      const blob = await response.blob();

      if (blob.type.startsWith("image/")) {
        const blobUrl = URL.createObjectURL(blob);
        triggerLink(blobUrl);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
        return;
      }
    } catch (err) {
      // Fallback below
    }

    window.open(pic.image, "_blank");
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Explore</h1>
              <p className="text-sm text-slate-500">
                Free 1080p downloads • Unlimited 4K with Pro Subscription
              </p>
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

          {/* Natural Ratio Masonry Grid */}
          {loading ? (
            <div className="bg-white rounded-2xl border p-10 text-center">
              <p className="text-sm text-slate-500">Loading pics...</p>
            </div>
          ) : currentPics.length === 0 ? (
            <div className="bg-white rounded-2xl border p-10 text-center">
              <p className="text-sm text-slate-500">No pics found.</p>
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {currentPics.map((pic) => (
                <div
                  key={pic.id}
                  className="break-inside-avoid bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
                >
                  <div className="relative">
                    <Link to={`/view/${pic.id}`}>
                      <img
                        src={pic.image}
                        alt={pic.title}
                        className="w-full h-auto block cursor-pointer"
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
                      <button
                        onClick={() => handleDownload(pic, "1080p")}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium flex items-center gap-1 cursor-pointer"
                      >
                        <FaDownload />
                        <span>1080p</span>
                      </button>

                      {isSubscribed ? (
                        <button
                          onClick={() => handleDownload(pic, "4K")}
                          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium flex items-center gap-1 cursor-pointer"
                        >
                          <FaDownload />
                          <span>4K</span>
                        </button>
                      ) : (
                        <Link
                          to="/subscribe"
                          className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium flex items-center gap-1"
                        >
                          <FaCrown className="text-amber-300" />
                          <span>4K</span>
                        </Link>
                      )}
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
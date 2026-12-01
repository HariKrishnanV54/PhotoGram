import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FaHeart, FaDownload, FaArrowLeft, FaCrown } from "react-icons/fa6";
import { fetchImages } from "../redux/slice/ImgSlice";
import { addToWishlist } from "../redux/slice/WishListSlice";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function View() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { allImages } = useSelector((state) => state.images);
  const wishlist = useSelector((state) => state.wishlistReducer);
  const isSubscribed = sessionStorage.getItem("isPro") === "true";

  useEffect(() => {
    if (allImages.length === 0) {
      dispatch(fetchImages());
    }
  }, [dispatch, allImages.length]);

  const pic = allImages.find((item) => String(item.id) === String(id)) || allImages[0];

  const handleSave = () => {
    const exists = wishlist.find((item) => item.id === pic.id);
    if (exists) {
      alert("Already in Saved Pics!");
    } else {
      dispatch(addToWishlist(pic));
      alert("Saved to Saved Pics!");
    }
  };

  const handleDownload = async (suffix) => {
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

  if (!pic) {
    return (
      <div className="flex min-h-screen bg-slate-50">
        <SideBar />
        <div className="flex-1 flex flex-col">
          <TopBar />
          <main className="p-6 flex-1">
            <div className="bg-white rounded-2xl border p-10 text-center">
              <p className="text-sm text-slate-500">Loading pic...</p>
            </div>
          </main>
          <Footer />
        </div>
      </div>
    );
  }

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
                className="w-full h-auto max-h-[600px] object-contain rounded-xl"
              />
            </div>

            <div className="p-8 flex flex-col justify-between">
              <div>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-xs font-medium">
                  {pic.category}
                </span>
                <h1 className="text-2xl font-bold text-slate-900 mt-3">{pic.title}</h1>
                <p className="text-xs text-slate-400 mt-1">
                  {pic.photographer} {pic.location && `• ${pic.location}`}
                </p>
                <p className="text-sm text-slate-600 mt-4">{pic.description}</p>

                {/* Free 1080p Box */}
                <div className="mt-6 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold">1080p HD (Free)</h3>
                    <p className="text-xs text-slate-500">Personal wallpaper use</p>
                  </div>
                  <button
                    onClick={() => handleDownload("1080p")}
                    className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                  >
                    <FaDownload />
                    <span>Free 1080p</span>
                  </button>
                </div>

                {/* 4K Subscription Box */}
                <div className="mt-3 p-4 rounded-xl border-2 border-blue-600 bg-blue-50/30 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold flex items-center gap-1.5">
                      <FaCrown className="text-amber-500" />
                      <span>4K Ultra-HD Quality</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      {pic.resolution || "6000 × 4000 px"} • Included with 4K Pro
                    </p>
                  </div>

                  {isSubscribed ? (
                    <button
                      onClick={() => handleDownload("4K")}
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                    >
                      <FaDownload />
                      <span>Download 4K</span>
                    </button>
                  ) : (
                    <Link
                      to="/subscribe"
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium flex items-center gap-1.5"
                    >
                      <FaCrown className="text-amber-300" />
                      <span>Get 4K</span>
                    </Link>
                  )}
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
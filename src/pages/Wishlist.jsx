import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FaTrash, FaDownload, FaCrown } from "react-icons/fa6";
import { removeWishlistItem, clearWishlist } from "../redux/slice/WishListSlice";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function Wishlist() {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlistReducer);
  const isSubscribed = sessionStorage.getItem("isPro") === "true";

  const handleDownload4K = async (pic) => {
    const triggerLink = (href) => {
      const link = document.createElement("a");
      link.href = href;
      link.download = `${pic.title}-4K.jpg`;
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
                      <p className="text-xs text-slate-400 mt-0.5">{pic.category}</p>

                      <div className="mt-4 flex items-center gap-2">
                        {isSubscribed ? (
                          <button
                            onClick={() => handleDownload4K(pic)}
                            className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs flex items-center gap-1.5 cursor-pointer"
                          >
                            <FaDownload />
                            <span>Download 4K</span>
                          </button>
                        ) : (
                          <Link
                            to="/subscribe"
                            className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs flex items-center gap-1.5"
                          >
                            <FaCrown className="text-amber-300" />
                            <span>Get 4K Pro</span>
                          </Link>
                        )}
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
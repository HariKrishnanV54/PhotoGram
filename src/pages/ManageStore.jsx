import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FaCloudArrowUp, FaTrash } from "react-icons/fa6";
import { addImage, deleteImage } from "../redux/ImgSlice";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function ManageStore() {
  const dispatch = useDispatch();
  const { allImages } = useSelector((state) => state.images);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Automotive");
  const [price4K, setPrice4K] = useState("");
  const [image, setImage] = useState("");

  const handlePublish = (e) => {
    e.preventDefault();
    if (!title || !price4K || !image) {
      alert("Fill all fields!");
      return;
    }
    dispatch(
      addImage({
        title,
        category,
        price4K: Number(price4K),
        image,
        description: "Free 1080p wallpaper & commercial 4K print.",
      })
    );
    setTitle("");
    setPrice4K("");
    setImage("");
    alert("Pin added!");
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          <h1 className="text-2xl font-bold text-slate-900 mb-6">Creator Studio</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={handlePublish}
              className="bg-white rounded-2xl border p-6 space-y-4 h-fit"
            >
              <h2 className="text-base font-bold">Add New Pin</h2>

              <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border text-sm"
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border text-sm bg-white"
              >
                <option>Automotive</option>
                <option>Nature</option>
                <option>Portraits</option>
                <option>Minimalist</option>
              </select>

              <input
                type="number"
                placeholder="4K Price (₹)"
                value={price4K}
                onChange={(e) => setPrice4K(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border text-sm"
              />

              <input
                type="text"
                placeholder="Image URL"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border text-sm"
              />

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
              >
                <FaCloudArrowUp />
                <span>Publish</span>
              </button>
            </form>

            <div className="lg:col-span-2 bg-white rounded-2xl border overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b text-xs text-slate-500">
                    <th className="py-3 px-4">Photo</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">4K Price</th>
                    <th className="py-3 px-4">Delete</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-sm">
                  {allImages.map((pin) => (
                    <tr key={pin.id}>
                      <td className="py-3 px-4 flex items-center gap-3">
                        <img
                          src={pin.image}
                          alt={pin.title}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <span className="font-bold">{pin.title}</span>
                      </td>
                      <td className="py-3 px-4">{pin.category}</td>
                      <td className="py-3 px-4 font-bold">₹{pin.price4K}</td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => dispatch(deleteImage(pin.id))}
                          className="text-rose-500 cursor-pointer"
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default ManageStore;
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FaCloudArrowUp, FaTrash } from "react-icons/fa6";
import { fetchImages, addImage, deleteImage } from "../redux/slice/ImgSlice";
import Footer from "../components/Footer";
import TopBar from "../components/TopBar";
import SideBar from "../components/SideBar";

function ManageStore() {
  const dispatch = useDispatch();
  const { allImages } = useSelector((state) => state.images);

  const [title, setTitle] = useState("");
  const [photographer, setPhotographer] = useState("");
  const [category, setCategory] = useState("Automotive");
  const [customCategory, setCustomCategory] = useState("");
  const [image, setImage] = useState("");

  const defaultCategories = ["Automotive", "Nature", "Portraits", "Minimalist"];
  const categories = [
    ...new Set([
      ...defaultCategories,
      ...allImages.map((pic) => pic.category).filter(Boolean),
    ]),
  ];

  useEffect(() => {
    if (allImages.length === 0) {
      dispatch(fetchImages());
    }
  }, [dispatch, allImages.length]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handlePublish = (e) => {
    e.preventDefault();
    const finalCategory =
      category === "__new__" ? customCategory.trim() : category;

    if (!title || !photographer.trim() || !finalCategory || !image) {
      alert("Fill all fields!");
      return;
    }

    dispatch(
      addImage({
        title,
        photographer: photographer.trim(),
        category: finalCategory,
        image,
        description: "Free 1080p wallpaper & unlimited 4K with Pro subscription.",
      })
    );
    setTitle("");
    setPhotographer("");
    setCategory(finalCategory);
    setCustomCategory("");
    setImage("");
    e.target.reset();
    alert("Pic added!");
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <SideBar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 flex-1">
          <h1 className="text-2xl font-bold text-slate-900 mb-6">Upload Pic</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={handlePublish}
              className="bg-white rounded-2xl border p-6 space-y-4 h-fit"
            >
              <h2 className="text-base font-bold">Add New Pic</h2>

              <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border text-sm"
              />

              <input
                type="text"
                placeholder="Photographer Name"
                value={photographer}
                onChange={(e) => setPhotographer(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border text-sm"
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border text-sm bg-white"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
                <option value="__new__">+ Add New Category</option>
              </select>

              {category === "__new__" && (
                <input
                  type="text"
                  placeholder="Enter new category name"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border text-sm"
                />
              )}

              <div className="space-y-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full px-3 py-2 rounded-xl border text-sm file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-blue-50 file:text-blue-600 cursor-pointer"
                />

                <input
                  type="text"
                  placeholder="Or paste Image URL"
                  value={image.startsWith("data:") ? "" : image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border text-sm"
                />
              </div>

              {image && (
                <img
                  src={image}
                  alt="Preview"
                  className="w-full h-36 object-cover rounded-xl border"
                />
              )}

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
              >
                <FaCloudArrowUp />
                <span>Publish Pic</span>
              </button>
            </form>

            <div className="lg:col-span-2 bg-white rounded-2xl border overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b text-xs text-slate-500">
                    <th className="py-3 px-4">Pic</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Access</th>
                    <th className="py-3 px-4">Delete</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-sm">
                  {allImages.map((pic) => (
                    <tr key={pic.id}>
                      <td className="py-3 px-4 flex items-center gap-3">
                        <img
                          src={pic.image}
                          alt={pic.title}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-bold">{pic.title}</p>
                          <p className="text-xs text-slate-400">{pic.photographer}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">{pic.category}</td>
                      <td className="py-3 px-4">
                        <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium">
                          1080p Free / 4K Pro
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => dispatch(deleteImage(pic.id))}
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
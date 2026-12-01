import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = (import.meta.env.VITE_API_URL || "https://YOUR-ACTUAL-RENDER-URL.onrender.com").replace(/\/$/, "");
const API_URL = `${BASE_URL}/images`;

// 1. Fetch all images from json-server
export const fetchImages = createAsyncThunk("images/fetchImages", async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

// 2. Add a new image to db.json
export const addImage = createAsyncThunk("images/addImage", async (imageData) => {
  const newImage = {
    id: String(Date.now()),
    resolution: "6000 × 4000 px",
    photographer: "Hari Krishnan",
    location: "Kochi",
    ...imageData
  };
  const response = await axios.post(API_URL, newImage);
  return response.data;
});

// 3. Delete an image from db.json
export const deleteImage = createAsyncThunk("images/deleteImage", async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});

const ImgSlice = createSlice({
  name: "images",
  initialState: {
    allImages: [],
    filteredImages: [],
    selectedCategory: "All",
    searchQuery: "",
    loading: false,
    error: ""
  },
  reducers: {
    filterByCategory: (state, action) => {
      state.selectedCategory = action.payload;
      const query = state.searchQuery.toLowerCase();
      state.filteredImages = state.allImages.filter((item) => {
        const matchesCat =
          action.payload === "All" || item.category === action.payload;
        const matchesSearch =
          (item.title || "").toLowerCase().includes(query) ||
          (item.photographer || "").toLowerCase().includes(query);
        return matchesCat && matchesSearch;
      });
    },
    searchImages: (state, action) => {
      state.searchQuery = action.payload;
      const query = action.payload.toLowerCase();
      state.filteredImages = state.allImages.filter((item) => {
        const matchesCat =
          state.selectedCategory === "All" ||
          item.category === state.selectedCategory;
        const matchesSearch =
          (item.title || "").toLowerCase().includes(query) ||
          (item.photographer || "").toLowerCase().includes(query);
        return matchesCat && matchesSearch;
      });
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Images
      .addCase(fetchImages.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchImages.fulfilled, (state, action) => {
        state.loading = false;
        state.allImages = action.payload;
        state.filteredImages = action.payload;
      })
      .addCase(fetchImages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch images";
      })

      // Add Image
      .addCase(addImage.fulfilled, (state, action) => {
        state.allImages.unshift(action.payload);
        state.filteredImages = state.allImages;
      })

      // Delete Image
      .addCase(deleteImage.fulfilled, (state, action) => {
        state.allImages = state.allImages.filter(
          (item) => String(item.id) !== String(action.payload)
        );
        state.filteredImages = state.filteredImages.filter(
          (item) => String(item.id) !== String(action.payload)
        );
      });
  }
});

export const { filterByCategory, searchImages } = ImgSlice.actions;
export default ImgSlice.reducer;
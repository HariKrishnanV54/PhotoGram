import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: [],
  reducers: {
    addToWishlist: (state, action) => {
      const existing = state.find((item) => item.id === action.payload.id);
      if (!existing) {
        state.push(action.payload);
      }
    },
    removeWishlistItem: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    },
    clearWishlist: () => {
      return [];
    },
  },
});

export const { addToWishlist, removeWishlistItem, clearWishlist } =
  wishlistSlice.actions;
export default wishlistSlice.reducer;
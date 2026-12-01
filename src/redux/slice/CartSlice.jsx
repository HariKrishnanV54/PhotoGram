import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const existing = state.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.quantity++;
        existing.totalPrice = existing.quantity * existing.price4K;
      } else {
        state.push({
          ...action.payload,
          quantity: 1,
          totalPrice: action.payload.price4K,
        });
      }
    },
    incrementCart: (state, action) => {
      const existing = state.find((item) => item.id === action.payload);
      existing.quantity++;
      existing.totalPrice = existing.quantity * existing.price4K;
    },
    decrementCart: (state, action) => {
      const existing = state.find((item) => item.id === action.payload);
      existing.quantity--;
      existing.totalPrice = existing.quantity * existing.price4K;
    },
    removeCartItem: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    },
    emptyCart: () => {
      return [];
    },
  },
});

export const {
  addToCart,incrementCart, decrementCart,removeCartItem,emptyCart,
} = cartSlice.actions;
export default cartSlice.reducer;
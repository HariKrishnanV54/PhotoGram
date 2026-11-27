import { configureStore } from "@reduxjs/toolkit";
import ImgSlice from "./ImgSlice";
import wishlistSlice from "./WishListSlice";
import cartSlice from "./CartSlice";

const photoStore = configureStore({
  reducer: {
    images: ImgSlice,
    wishlistReducer: wishlistSlice,
    cartReducer: cartSlice,
  },
});

export default photoStore;
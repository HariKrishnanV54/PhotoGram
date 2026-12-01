import { configureStore } from "@reduxjs/toolkit";
import ImgSlice from "./ImgSlice";
import WishListSlice from "./WishListSlice";
import CartSlice from "./CartSlice";

const PhotoStore = configureStore({
  reducer: {
    images: ImgSlice,
    wishlistReducer: WishListSlice,
    cartReducer: CartSlice,
  },
});

export default PhotoStore;
import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./slices/cartSlice";
import productSlice from "./slices/productSlice";

const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
    products: productSlice.reducer,
  },
});

store.subscribe(() => {
  try {
    const cartState = store.getState().cart;
    localStorage.setItem("cartState", JSON.stringify(cartState));
  } catch (err) {
    console.error("Failed to save cart state:", err);
  }
});

export default store;

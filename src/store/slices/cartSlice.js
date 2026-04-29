import { createSlice } from "@reduxjs/toolkit";

const loadState = () => {
  try {
    const serializedState = localStorage.getItem("cartState");
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined;
  }
};

const savedState = loadState();

const initialState = savedState || {
  cartProducts: {},
  savedForLater: {},
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const productId = action.payload;
      if (state.cartProducts[productId]) {
        state.cartProducts[productId] += 1;
      } else {
        state.cartProducts[productId] = 1;
      }
      if (state.savedForLater[productId]) {
        delete state.savedForLater[productId];
      }
    },
    removeFromCart: (state, action) => {
      const productId = action.payload;
      if (state.cartProducts[productId]) {
        delete state.cartProducts[productId];
      }
    },
    decreaseQuantity: (state, action) => {
      const productId = action.payload;
      if (state.cartProducts[productId]) {
        if (state.cartProducts[productId] > 1) {
          state.cartProducts[productId] -= 1;
        } else {
          delete state.cartProducts[productId];
        }
      }
    },
    clearAllItems: (state) => {
      state.cartProducts = {};
    },
    saveForLater: (state, action) => {
      const productId = action.payload;
      const quantity = state.cartProducts[productId];
      if (quantity) {
        delete state.cartProducts[productId];
        if (state.savedForLater[productId]) {
          state.savedForLater[productId] += quantity;
        } else {
          state.savedForLater[productId] = quantity;
        }
      }
    },
    moveToCart: (state, action) => {
      const productId = action.payload;
      const quantity = state.savedForLater[productId];
      if (quantity) {
        delete state.savedForLater[productId];
        if (state.cartProducts[productId]) {
          state.cartProducts[productId] += quantity;
        } else {
          state.cartProducts[productId] = quantity;
        }
      }
    },
    removeFromSaved: (state, action) => {
      const productId = action.payload;
      if (state.savedForLater[productId]) {
        delete state.savedForLater[productId];
      }
    },
    updateQuantity: (state, action) => {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        delete state.cartProducts[productId];
      } else {
        state.cartProducts[productId] = quantity;
      }
    },
  },
});

const { actions: cartActions } = cartSlice;
export { cartActions, cartSlice as default };

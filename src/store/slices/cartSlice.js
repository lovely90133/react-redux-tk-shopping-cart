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
  cartProductIDs: [],
  savedForLaterIDs: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      console.log(
        "cartProductIDs: ",
        state.cartProductIDs,
        "action.payload: ",
        action.payload
      );
      state.cartProductIDs = [action.payload, ...state.cartProductIDs];
      state.savedForLaterIDs = state.savedForLaterIDs.filter(
        (id) => id !== action.payload
      );
    },
    removeFromCart: (state, action) => {
      console.log(
        "cartProductIDs: ",
        state.cartProductIDs,
        "action.payload: ",
        action.payload
      );
      const indexOfId = state.cartProductIDs.indexOf(action.payload);
      if (indexOfId > -1) {
        state.cartProductIDs.splice(indexOfId, 1);
      }
    },
    clearAllItems: (state) => {
      state.cartProductIDs = [];
    },
    saveForLater: (state, action) => {
      console.log(
        "saveForLater - cartProductIDs: ",
        state.cartProductIDs,
        "action.payload: ",
        action.payload
      );
      const indexOfId = state.cartProductIDs.indexOf(action.payload);
      if (indexOfId > -1) {
        state.cartProductIDs.splice(indexOfId, 1);
      }
      if (!state.savedForLaterIDs.includes(action.payload)) {
        state.savedForLaterIDs = [action.payload, ...state.savedForLaterIDs];
      }
    },
    moveToCart: (state, action) => {
      console.log(
        "moveToCart - savedForLaterIDs: ",
        state.savedForLaterIDs,
        "action.payload: ",
        action.payload
      );
      const indexOfId = state.savedForLaterIDs.indexOf(action.payload);
      if (indexOfId > -1) {
        state.savedForLaterIDs.splice(indexOfId, 1);
      }
      if (!state.cartProductIDs.includes(action.payload)) {
        state.cartProductIDs = [action.payload, ...state.cartProductIDs];
      }
    },
    removeFromSaved: (state, action) => {
      console.log(
        "removeFromSaved - savedForLaterIDs: ",
        state.savedForLaterIDs,
        "action.payload: ",
        action.payload
      );
      const indexOfId = state.savedForLaterIDs.indexOf(action.payload);
      if (indexOfId > -1) {
        state.savedForLaterIDs.splice(indexOfId, 1);
      }
    },
  },
});

const { actions: cartActions } = cartSlice;
export { cartActions, cartSlice as default };

import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import booksReducer from "./booksSlice";

// Central Redux store for the application.
// Currently manages:
// - cart: items added from the BookDetails page
// - books: main library catalog (browse, details, add book)
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    books: booksReducer,
  },
});

export default store;
import { createSlice } from "@reduxjs/toolkit";
import { Books as initialBooks } from "./mockData";

// Slice responsible for the library's book catalog.
// It is seeded from mockData and can be extended at runtime
// when users add new books via the AddBook form.
const booksSlice = createSlice({
  name: "books",
  initialState: {
    // Keep the canonical list of books here so that all
    // views (browse, details, etc.) read from a single source of truth.
    list: initialBooks,
  },
  reducers: {
    addBook: (state, action) => {
      // Insert the newly created book at the beginning so that
      // it appears first on the browse page.
      state.list.unshift(action.payload);
    },
  },
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;


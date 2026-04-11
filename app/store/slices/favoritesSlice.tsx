import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Book {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    imageLinks?: {
      thumbnail?: string;
    };
    publisher?: string;
    description?: string;
    pageCount?: number;
    previewLink?: string;
    categories?: string[];
  };
}

interface FavoritesState {
  list: Book[];
}

const initialState: FavoritesState = {
  list: [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,

  reducers: {
    toggleFavorite: (state, action: PayloadAction<Book>) => {
      const book = action.payload;

      const exists = state.list.find((b) => b.id === book.id);

      if (exists) {
        state.list = state.list.filter((b) => b.id !== book.id);
      } else {
        state.list.push(book);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface Book {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    imageLinks?: {
      thumbnail?: string;
    };
    publisher: string,
    description: string,
    pageCount:number,
    previewLink:string,
    categories:any[],
  };
}

interface BooksState {
  [x: string]: any;
  list: Book[];
  loading: boolean;
  error: string | null;
}

export const getBooks = createAsyncThunk<Book[], string>(
  "books/getBooks",
  async (query ) => {
    const res = await fetch(
    //   `https://www.googleapis.com/books/v1/volumes?q=react?q=${query}`
    `./book.json`
    );
    const data = await res.json();
    // console.log(data);
    
 const allBooks: Book[] = data.items || [];

    if (!query || query.trim() === "" || query === "classic literature") {
      return allBooks;
    }

    const filteredBooks = allBooks.filter((book) => {
      const title = book.volumeInfo.title.toLowerCase();
      const authors = book.volumeInfo.authors?.join(" ").toLowerCase() || "";
      const searchTerm = query.toLowerCase();

      return title.includes(searchTerm) || authors.includes(searchTerm);
    });

    return filteredBooks;
    }
);

const BookSlice = createSlice({
  name: "books",
  initialState: {
    list: [],
    loading: false,
    error: null,
  } as BooksState,

  reducers: {
    
  },

  extraReducers: (builder) => {
    builder.addCase(getBooks.pending, (state) => {
      state.loading = true;
      state.error = null;
    });

    builder.addCase(getBooks.fulfilled, (state, action) => {
      state.loading = false;
      state.list = action.payload;
    });

    builder.addCase(getBooks.rejected, (state) => {
      state.loading = false;
      state.error = "Failed to load books";
    });
  },
});

export default BookSlice.reducer;
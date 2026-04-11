"use client";

import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useAppDispatch } from "../store/slices/hooks";
import { getBooks } from "../store/slices/bookSlice";
import { useEffect, useState } from "react";
import BookGrid from "./BookGrid";

export default function Search() {
  const dispatch = useAppDispatch();

  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");

  // debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounced(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  // fetch
  useEffect(() => {
    if (debounced.trim().length > 2) {
      dispatch(getBooks(debounced));
    }
  }, [debounced, dispatch]);

  return (
    <div className="relative w-[40%] focus-within:w-[45%] transition-all duration-300">
      <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for books, authors, or topics..."
        className="w-full bg-white rounded-full py-2 pl-10 text-gray-700 outline-none shadow-sm"
      />
    </div>
  );
}
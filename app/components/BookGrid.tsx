"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/slices/hooks";
import { getBooks } from "../store/slices/bookSlice";
import BookCard from "./BookCard";

export default function BookGrid() {
  const dispatch = useAppDispatch();
  const { list, loading, error } = useAppSelector((state) => state.books);

  useEffect(() => {
    dispatch(getBooks("classic literature"));
  }, [dispatch]);

  if (loading) return <div className="p-12 text-center text-[#4B3621] font-serif italic">Loading books...</div>;
  if (error) return <div className="p-12 text-center text-red-600">{error}</div>;

  return (
    <div className="bg-[#f5f2ee] px-8 py-10 min-h-screen">
      <h2 className="text-2xl font-serif italic font-semibold mb-8 text-[#2C1E12] border-b border-[#2C1E12]/10 pb-4">
        Explore our Collection
      </h2>

      {list.length === 0 ? (
        <p className="text-center py-10 text-gray-500">No books found. Try a different search.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {list.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

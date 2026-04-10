"use client";
import { useEffect, useState } from "react";
import BookCard from "./BookCard";

export default function BookGrid() {
  const [books, setBooks] = useState([]);
  
  useEffect(() => {
   fetch("https://www.googleapis.com/books/v1/volumes?q=react")      .then((res) => res.json())
      .then((data) => setBooks(data.items || []));
  }, []);

  return (
    <div className="bg-[#f5f2ee] px-8 py-10">
      <h2 className="text-xl font-semibold mb-6">
        Classic literature
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {books.map((book, i) => (
          <BookCard key={i} book={book} />
        ))}
      </div>
    </div>
  );
}
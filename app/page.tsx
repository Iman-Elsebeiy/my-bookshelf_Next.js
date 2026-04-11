"use client"
import Hero from "./components/Hero";
import BookGrid from "./components/BookGrid";
import { useAppSelector } from "./store/slices/hooks";
import { useState } from "react";

export default function Home() {

  const { books, loading, error } = useAppSelector((state) => state.books);
  const [isSearching, setIsSearching] = useState(false);
  
  return (
    <div className="textAlign-center bg-[#FAF9F6] min-h-screen">
      <Hero />
      <BookGrid books={books} isLoading={loading} />
      <div className="h-5 bg-[#5D4037]"  />

    </div>
  );
}
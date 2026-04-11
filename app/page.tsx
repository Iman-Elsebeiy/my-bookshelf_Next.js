"use client"
import Hero from "./components/Hero";
import BookGrid from "./components/BookGrid";

export default function Home() {


  
  return (
    <div className="textAlign-center bg-[#FAF9F6] min-h-screen">
      <Hero />
      <BookGrid />
      <div className="h-5 bg-[#5D4037]"  />

    </div>
  );
}
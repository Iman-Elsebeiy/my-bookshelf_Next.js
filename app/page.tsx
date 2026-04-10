import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BookGrid from "./components/BookGrid";

export default function Home() {
  return (
    <div className="textAlign-center bg-[#FAF9F6] min-h-screen">
      <Navbar />
      <Hero />
      <BookGrid />
      <div className="h-5 bg-[#966F33]"  />
      <BookGrid />
      <div className="h-5 bg-[#966F33]"  />

    </div>
  );
}
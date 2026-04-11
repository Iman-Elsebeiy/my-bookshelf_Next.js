import Search from "./Search";

export default function Hero() {
  return (
    // <div className="relative">
      <div className="bg-gradient-to-b from-[#5D4037] via-[#4B3621] to-[#3E2723] text-[#F5F5DC] h-[400px] flex flex-col items-center justify-center py-16 shadow-lg">
        <h1 className="text-4xl font-bold mb-2 drop-shadow-md font-serif italic">My Bookshelf</h1>
        <p className="text-sm opacity-90 mb-8 font-serif italic">
          Discover your next favorite read. Browse, search, and save books.
        </p>
        <Search />
      </div>
    // </div>
  );
}

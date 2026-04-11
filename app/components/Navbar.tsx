import { BookOpenIcon } from "@heroicons/react/16/solid";
import Link from "next/link";
export default function Navbar() {
  return (
    <div className="bg-[#2C1E12] text-white flex justify-between items-center font-serif italic px-8 py-4 top-0 left-0 w-full fixed z-50">

       <Link href="/" className="flex items-center gap-2">
        <BookOpenIcon className="w-6 h-6 text-[#F5F5DC]" />
        <span className="text-lg font-bold">My Bookshelf</span>
      </Link>

      <div className="flex gap-6 text-sm">
        <Link href="/" className="hover:text-gray-300 transition">
          Browse
        </Link>
        <Link href="/fav" className="bg-[#8c5a3c] px-4 py-1 rounded-xl">
          ♡ Favorites
        </Link>

      </div>
    </div>
  );
}
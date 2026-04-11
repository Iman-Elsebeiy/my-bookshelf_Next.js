"use client";

import { BookOpenIcon } from "@heroicons/react/24/outline";
import { useAppSelector } from "../store/slices/hooks";
import BookCard from "../components/BookCard";

export default function Favorites() {
  const favorites = useAppSelector((state) => state.favorites.list);

  return (
    <div className="px-8 py-10 mx-30 my-20">
      <h1 className="text-xl font-bold">My Favorites</h1>

      {/* IF EMPTY */}
      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20 gap-2">
          <div className="bg-[#FAF9F6] p-3 rounded-full">
            <BookOpenIcon className="w-8 h-8 text-gray-400" />
          </div>

          <p className="text-gray-600 mt-4">
            Your shelf is empty
          </p>

          <p className="text-gray-500 mt-4 text-center">
            Start browsing and tap the heart icon on books you love to add them here.
          </p>
        </div>
      ) : (

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-10">
          {favorites.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}
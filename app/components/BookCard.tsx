"use client";

import { HeartIcon as HeartOutline  } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid  } from "@heroicons/react/24/solid";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "../store/slices/hooks";
import { toggleFavorite } from "../store/slices/favoritesSlice";

interface Book {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    imageLinks?: {
      thumbnail?: string;
    };
    publisher?: string;     // أضف هذه الحقول
    description?: string;
    pageCount?: number;
    previewLink?: string;
    categories?: string[];
  };
}


export default function BookCard({ book }: { book: Book }) {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.favorites);

  const isFav = favorites.list.some((b) => b.id === book.id);
  return (
    <div className="bg-white rounded-xl shadow hover:scale-105 transition p-2">
      
      <div className="relative">
        <img
          src={book.volumeInfo.imageLinks?.thumbnail || "/no-image.png"}
          alt={book.volumeInfo.title || "No title"}
          className="rounded-lg h-64 w-full object-cover"
        />

        <button
          onClick={(e) => {
            e.preventDefault(); // يمنع أي سلوك افتراضي
             e.stopPropagation();
            // console.log("clicked");
            dispatch(toggleFavorite(book));
          }}
          className="absolute top-2 right-2 z-10 bg-[#F5F5DC] p-1.5 rounded-full shadow-md hover:bg-[#EEDC82] transition group cursor-pointer"
        >
          {isFav ? (
    <HeartSolid className="w-5 h-5 transition-all duration-300" />
  ) : (
    <HeartOutline className="w-5 h-5 transition-all duration-300" />
  )}
        </button>
      </div>

      <Link href={`/book/${book.id}`}>
        <h3 className="text-sm font-semibold mt-2 text-center">
          {book.volumeInfo.title
            ? book.volumeInfo.title.substring(0, 40)
            : "No Title"}
        </h3>
      </Link>

      <p className="text-xs mt-2 text-gray-500 text-center">
        {book.volumeInfo.authors?.join(", ") || "Unknown Author"}
      </p>
    </div>
  );
}
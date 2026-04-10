import { HeartIcon } from "@heroicons/react/24/outline";
interface BookCardProps {
  book: {
    volumeInfo: {
      title: string;
      imageLinks?: {
        thumbnail?: string;
      };
      authors?: string[];
    };
  }
}
export default function BookCard({ book }: BookCardProps) {
  return (
    <div className="bg-white rounded-xl shadow hover:scale-105 transition p-2">
      <div className="relative">
        <img
          src={book.volumeInfo.imageLinks?.thumbnail}
          alt={book.volumeInfo.title}
          className="rounded-lg h-75 w-full object-cover"
        />

        <button className="absolute top-2 right-2 bg-[#F5F5DC] p-1.5 rounded-full shadow-md hover:bg-[#EEDC82] transition group">
            <HeartIcon className="w-5 h-5 text-[#4B3621] group-hover:text-red-600 transition" />
        </button>
      </div>

      <h3 className="text-sm font-semibold mt-2">
        {book.volumeInfo.title.substring(0, 40)}...
      </h3>
      <p className="text-xs mt-2 text-gray-500">
        {book.volumeInfo.authors?.join(", ")}
      </p>
    </div>
  );
}
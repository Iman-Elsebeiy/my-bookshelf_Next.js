import { BookOpenIcon } from "@heroicons/react/16/solid";
export default function Navbar() {
  return (
    <div className="bg-[#2C1E12] text-white flex justify-between items-center font-serif italic px-8 py-4">

        <div className="flex gap-1"><BookOpenIcon className="w-6 h-6" />
        <h1 className="font-semibold">
        My Bookshelf
      </h1>
   </div>

      <div className="flex gap-6 text-sm">
        <button id="brwos-btn" className="bg-[#8c5a3c] px-4 py-1 rounded-xl">
          Browse 
        </button>
        <button>♡ Favorites</button>
      </div>
    </div>
  );
}
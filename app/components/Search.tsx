   import { MagnifyingGlassIcon } from "@heroicons/react/16/solid";
export default function Search() {
  return (
   <div className="relative w-[40%] focus-within:w-[45%] transition-all duration-300">
    <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
    <input
        type="text"
        placeholder="Search for books, authors, or topics..."
        className="w-full bg-white rounded-full py-2 pl-10  text-gray-700 placeholder:text-gray-400 outline-none shadow-sm transition"
    />
</div>
    );  
}
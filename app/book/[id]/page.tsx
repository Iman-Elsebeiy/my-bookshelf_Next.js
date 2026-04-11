"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useAppDispatch, useAppSelector } from "../../store/slices/hooks";
import { getBooks } from "../../store/slices/bookSlice";
// import BookCard from "../../components/BookCard";
import { BookOpenIcon, HeartIcon } from "@heroicons/react/24/outline";

function Details() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
// console.log(id);

  const { list, loading } = useAppSelector((state) => state.books);

  useEffect(() => {
    if (list.length === 0) {
      dispatch(getBooks());
    //   console.log(list);
      
    }
  }, [dispatch]);

  const book = list.find((b) => b.id === id);
//   console.log(book);
//   const info =book?.volumeInfo
  if (loading) return <p>Loading...</p>;
  if (!book) return
  (<div className="flex flex-col items-center justify-center mt-20 gap-2">    
        <div className="bg-[#FAF9F6] p-3 rounded-full">
            <BookOpenIcon className="w-8 h-8 inline-block ml-1 text-gray-400" />
        </div>
       <p className="text-gray-600 mt-4">Not Found</p>
    </div>);

  return(
      <div className="flex gap-8 mt-8 align-center justify-center">
      
      {/* IMAGE */}
      <div className="w-[50%] flex justify-center">
        <img src={
            book.volumeInfo.imageLinks?.thumbnail || "/no-image.png"
          }
          alt={book.volumeInfo.title || "No title"}
          className="w-[50%] object-cover"/>
      </div>

       <div className=" flex flex-col justify-center gap-2 p-6 w-[50%]">
         {/* Title */} 
         <h1 className="text-3xl md:text-3xl">
         {book.volumeInfo.title} </h1>
          {/* Authors */}
           <p className="text-gray-500"> 
            {book.volumeInfo.authors?.join(", ") || "Unknown Author"} </p>
             {/* Pages */} 
             <p className="text-sm text-gray-500 flex mt-2"> 
                <BookOpenIcon className="w-6 h-6 text-gray-400" />
                {book.volumeInfo.pageCount || "N/A"} pages </p> 
                {/* Categories */} 
                <div className="flex gap-2 mt-3 flex-wrap">
                     {book.volumeInfo.categories?.map((cat: string, i: number) => (
                         <span key={i} className="text-[#F5F5DC] bg-yellow-800 rounded-lg p-1 text-xs">
                             {cat} 
                             </span> ))}
                     </div> 
                     {/* Publisher */}
                      <p className="text-sm text-gray-500 mt-3"> Published by {book.volumeInfo.publisher || "Unknown"} </p>
                       {/* Buttons */}
                        <div className="mt-5 flex gap-3"> 
                            {book.volumeInfo.previewLink && ( <a href={book.volumeInfo.previewLink} target="_blank" className="border border-[#6b4f3b] text-[#6b4f3b] px-4 py-2 rounded-full hover:bg-[#6b4f3b] hover:text-white transition"> Preview </a> )} 
                       </div> 
                       <hr className="text-gray-400 h-[3px]" /> 
                       {/* Description */} 
                       <div className="mt-8"> 
                        <h2 className="font-semibold mb-2"> About this book </h2>
                         <p className="text-sm leading-6 text-gray-700"> {book.volumeInfo.description ? book.volumeInfo.description.replace(/<[^>]+>/g, "") : "No description available."} </p> 
                         </div>
        </div>
    </div>

)
}

export default Details;
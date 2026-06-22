import React from "react";
import img1 from "../assets/img1.webp";
import img2 from "../assets/img2.webp";
import img3 from "../assets/img3.webp";
import img4 from "../assets/img4.webp";
import img5 from "../assets/img5.webp";
import img6 from "../assets/img6.webp";
import img7 from "../assets/img7.webp";
import img8 from "../assets/img8.webp";
import img9 from "../assets/img9.webp";
import img10 from "../assets/img10.webp";


const Trends = () => {
  const movies = [
    { id: 1, url: img1 },
    { id: 2, url: img2 },
    { id: 3, url: img3 },
    { id: 4, url: img4 },
    { id: 5, url: img5 },
    { id: 6, url: img6 },
    { id: 7, url: img7 },
    { id: 8, url: img8 },
    { id: 9, url: img9 },
    { id: 10, url: img10 },
  ];

  return (
    <div className="py-10">
      <h2 className="font-bold text-2xl md:text-3xl mb-6">
        Trending Now
      </h2>

      <div className="flex gap-4 md:gap-8 overflow-x-auto hide-scrollbar pb-8">
        {movies.map((movie) => (
          <div key={movie.id} className="relative flex-shrink-0 pt-5">
            <img
              className="rounded-2xl w-[140px] sm:w-[170px] md:w-[200px] transition-transform duration-300 hover:scale-105"
              src={movie.url}
              alt={`Movie ${movie.id}`}
            />

            <span
              className="absolute -bottom-6 -left-4 text-[70px] sm:text-[90px] md:text-[120px] font-black text-black"
              style={{
                WebkitTextStroke: "2px white",
              }}
            >
              {movie.id}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trends;
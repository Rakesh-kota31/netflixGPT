import { useRef } from "react";
import MovieCard from "./MovieCard.jsx";
import { capitalize } from "../utils/capitalize.jsx";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MovieCategory = (props) => {
  const { data } = props;

  const scrollRef = useRef(null);

  if (data === null) return <div className="text-white text-center py-8">Movies data is empty</div>;

  const categoryName = data[0];
  const movies_list = data[1];

  const scroll = (direction) => {
    const container = scrollRef.current;

    if (!container) return;

    const scrollAmount = container.clientWidth * 0.2;
    container.scrollTo({
      left:
        direction === "left"
          ? container.scrollLeft - scrollAmount
          : container.scrollLeft + scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="mb-12 px-6">
      {/* Category Title */}
      <h1 className="mb-4 font-bold text-white text-3xl md:text-4xl slide-in">
        <span className="text-gradient">{capitalize(categoryName)}</span>
      </h1>

      {/* Scrollable Container */}
      <div className="relative w-full group">
        {/* Left Arrow Button */}
        <button
          onClick={() => {
            scroll("left");
          }}
          className="absolute -left-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-red-600 text-white p-2 rounded-full z-10 opacity-0 group-hover:opacity-100 transition-all duration-300"
        >
          <ChevronLeft size={28} />
        </button>

        {/* Movies Container */}
        <div
          ref={scrollRef}
          className="flex flex-nowrap overflow-x-auto space-x-2 scroll-smooth no-scrollbar"
        >
          {movies_list.results.map((movie) => (
            <MovieCard key={movie.id} data={movie} />
          ))}
        </div>

        {/* Right Arrow Button */}
        <button
          onClick={() => {
            scroll("right");
          }}
          className="absolute -right-6 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-red-600 text-white p-2 rounded-full z-10 opacity-0 group-hover:opacity-100 transition-all duration-300"
        >
          <ChevronRight size={28} />
        </button>
      </div>
    </div>
  );
};

export default MovieCategory;

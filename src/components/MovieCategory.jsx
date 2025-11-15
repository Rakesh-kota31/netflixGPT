import { useRef } from "react";
import MovieCard from "./MovieCard.jsx";
import { capitalize } from "../utils/capitalize.jsx";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MovieCategory = (props) => {
  const { data } = props;

  const scrollRef = useRef(null);

  if (data === null) return <div>Movies data is empty</div>;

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
    <div>
      <h1 className="m-3 font-bold text-white text-3xl">{capitalize(categoryName)}</h1>
      <div className="relative w-full">
        <button
          onClick={() => {
            scroll("left");
          }}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full z-10 hover:bg-black transiton cursor-pointer"
        >
          <ChevronLeft size={24} />
        </button>

        <div
          ref={scrollRef}
          className=" flex flex-nowrap overflow-x-auto space-x-0 scroll-smooth no-scrollbar"
        >
          {movies_list.results.map((movie) => (
            <MovieCard key={movie.id} data={movie} />
          ))}
        </div>

        <button
          onClick={() => {
            scroll("right");
          }}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 text-white p-2 rounded-full z-10 hover:bg-black transiton cursor-pointer"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default MovieCategory;

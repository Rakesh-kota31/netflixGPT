import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TrailerComponent from "./TrailerComponent.jsx";
import { MOVIE_API_URL, OPTIONS } from "../utils/constants.js";

const FirstComponent = () => {
  const [nowPlaying, setNowPlaying] = useState(null);
  const scrollContainerRef = useRef(null);

  const fetchData = async () => {
    const json = await fetch(MOVIE_API_URL + "now_playing", OPTIONS);
    const data = await json.json();
    setNowPlaying(data);
  };

  const handleScroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = container.clientWidth; // Scroll by full viewport width
      if (direction === "left") {
        container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="relative w-full h-[100vh]">
      {/* Left Arrow Button */}
      <button
        onClick={() => handleScroll("left")}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors cursor-pointer"
        aria-label="Scroll left"
      >
        <ChevronLeft size={32} />
      </button>

      {/* Scrollable Container */}
      <div className="relative w-full h-full overflow-hidden">
        <div
          ref={scrollContainerRef}
          className="flex flex-nowrap scroll-smooth no-scrollbar w-full h-full snap-x snap-mandatory overflow-x-scroll"
        >
          {nowPlaying === null ? (
            <div></div>
          ) : (
            nowPlaying.results.map((movie) => (
              <TrailerComponent key={movie.id} data={movie} />
            ))
          )}
        </div>
      </div>

      {/* Right Arrow Button */}
      <button
        onClick={() => handleScroll("right")}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-colors cursor-pointer"
        aria-label="Scroll right" 
      >
        <ChevronRight size={32} />
      </button>
    </div>
  );
};

export default FirstComponent;

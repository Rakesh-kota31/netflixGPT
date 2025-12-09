import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TrailerComponent from "./TrailerComponent.jsx";
import { MOVIE_API_URL, OPTIONS } from "../utils/constants.jsx";

const FirstComponent = () => {
  const [nowPlaying, setNowPlaying] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const scrollContainerRef = useRef(null);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const json = await fetch(MOVIE_API_URL + "now_playing", OPTIONS);
      const data = await json.json();
      setNowPlaying(data);
    } catch (error) {
      console.error("Error fetching now playing movies:", error);
    } finally {
      setIsLoading(false);
    }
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

  if (isLoading) {
    return (
      <div className="relative w-full h-[100vh] flex items-center justify-center">
        <div className="text-white text-2xl">Loading trailers...</div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[100vh]">
      {/* Left Arrow Button */}
      <button
        onClick={() => handleScroll("left")}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-red-600 text-white rounded-full p-3 transition-all duration-300 hover:scale-110"
        aria-label="Scroll left"
      >
        <ChevronLeft size={36} />
      </button>

      {/* Scrollable Container */}
      <div className="relative w-full h-full overflow-hidden">
        <div
          ref={scrollContainerRef}
          className="flex flex-nowrap scroll-smooth no-scrollbar w-full h-full snap-x snap-mandatory overflow-x-scroll"
        >
          {nowPlaying === null ? (
            <div className="flex items-center justify-center w-full h-full text-white text-2xl">
              No trailers available
            </div>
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
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-red-600 text-white rounded-full p-3 transition-all duration-300 hover:scale-110"
        aria-label="Scroll right" 
      >
        <ChevronRight size={36} />
      </button>
    </div>
  );
};

export default FirstComponent;
    },
    {
      "iso_639_1": "en",
      "iso_3166_1": "US",
      "name": "#TBT Trailer",
      "key": "BdJKm16Co6M",
      "site": "YouTube",
      "size": 1080,
      "type": "Trailer",
      "official": true,
      "published_at": "2014-10-02T19:20:22.000Z",
      "id": "5c9294240e0a267cd516835f"
    }
  ]
}

{
          adult: false,
          backdrop_path: '/v8xVDqt8uCul3c3mgx4VpGCwxJC.jpg',
          genre_ids: [
            18,
            80
          ],
          id: 278,
          original_language: 'en',
          original_title: 'The Shawshank Redemption',
          overview: 'Imprisoned in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison, where he puts his accounting skills to work for an amoral warden. During his long stretch in prison, Dufresne comes to be admired by the other inmates -- including an older prisoner named Red -- for his integrity and unquenchable sense of hope.',
          popularity: 25.3318,
          poster_path: '/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg',
          release_date: '1994-09-23',
          title: 'The Shawshank Redemption',
          video: false,
          vote_average: 8.711,
          vote_count: 29158
        }
    
    */

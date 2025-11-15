import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TrailerComponent from "./TrailerComponent.jsx";
import { MOVIE_API_URL, OPTIONS } from "../utils/constants.jsx";

const FirstComponent = () => {
  const [nowPlaying, setNowPlaying] = useState(null);
  const scrollContainerRef = useRef(null);

  const fetchData = async () => {
    const json = await fetch(MOVIE_API_URL + "now_playing", OPTIONS);
    const data = await json.json();
    setNowPlaying(data);
    console.log(data);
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

/*<div className="absolute top-0 left-0 w-full h-full">
      <iframe
        className = ""
        width="560"
        height="315"
        src="https://www.youtube.com/embed/nb_fFj_0rq8?autoplay=1&mute=1"
        title="YouTube video player"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen="true"
      ></iframe>
    </div>
    
    {
  "id": 550,
  "results": [
    {
      "iso_639_1": "en",
      "iso_3166_1": "US",
      "name": "Fight Club (1999) Trailer - Starring Brad Pitt, Edward Norton, Helena Bonham Carter",
      "key": "O-b2VfmmbyA",
      "site": "YouTube",
      "size": 720,
      "type": "Trailer",
      "official": false,
      "published_at": "2016-03-05T02:03:14.000Z",
      "id": "639d5326be6d88007f170f44"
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

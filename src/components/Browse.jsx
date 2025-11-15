import FirstComponent from "./FirstComponent";
import SecondaryComponent from "./SecondaryComponent";
import { useFetch } from "../utils/useFetch.jsx";

const Browse = () => {
  const movie_categories = ["now_playing", "popular", "top_rated", "upcoming"];

  useFetch(movie_categories);

  return (
    <div className="relative w-full h-full bg-black">
      <FirstComponent />
      <SecondaryComponent />
    </div>
  );
};

export default Browse;

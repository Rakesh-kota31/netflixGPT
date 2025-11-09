import TrailerComponent from "./TrailerComponent";
import SecondaryComponent from "./SecondaryComponent";
import { useFetch } from "../utils/useFetch.jsx";


const Browse = () => {

  const movie_categories = ["popular", "top_rated", "upcoming"]
  
  useFetch(movie_categories);

  return (
    <div className="absoulte top-0 left-0 w-full h-full bg-black">
      <TrailerComponent />
      <SecondaryComponent />
    </div>
  );
};

export default Browse;

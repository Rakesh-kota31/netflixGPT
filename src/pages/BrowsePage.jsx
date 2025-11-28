import FirstComponent from "../components/FirstComponent.jsx";
import SecondaryComponent from "../components/SecondaryComponent.jsx";
import { useFetch } from "../hooks/useFetch.jsx";

const BrowsePage = () => {
  const movie_categories = ["popular", "top_rated", "upcoming"];

  useFetch(movie_categories);

  return (
    <div className="relative w-full h-full">
      <FirstComponent />
      <SecondaryComponent />
    </div>
  );
};

export default BrowsePage;

import { useSelector } from "react-redux";
import MovieCategory from "./MovieCategory.jsx";

const SecondaryComponent = () => {
  const movies = useSelector((store) => store.movies);

  return (
    <div className="relative w-full bg-gradient-to-b from-black/30 to-black/80 py-16">
      {movies === null ? (
        <div className="text-white text-center font-bold text-2xl py-16">
          Movies list not updated
        </div>
      ) : (
        <div>
          {movies.map((category, index) => {
            if (index !== 0)
              return <MovieCategory key={index} data={category} />;
            else
              return null;
          })}
        </div>
      )}
    </div>
  );
};

export default SecondaryComponent;

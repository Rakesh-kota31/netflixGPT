import { geminiAI } from "../utils/geminiAI";
import { fetchMovies } from "../utils/fetchMovies";
import MovieCard from "./MovieCard";
import { useEffect, useState } from "react";

const SearchByInput = (props) => {
  const { inputText } = props;

  const [moviesData, setMoviesData] = useState([]);

  const fetchData = async () => {
    const gemini_response = await geminiAI(inputText.current.value);
    const data = await fetchMovies(gemini_response);

    setMoviesData(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="m-5">
      {moviesData.length !== 0 && (
        <div>
          <h1 className="m-3 font-bold text-white text-3xl">
            Results for :{inputText.current?.value}
          </h1>
          <div className="flex flex-wrap">
            {moviesData
              .filter((m) => m !== undefined)
              .map((m) => (
                <MovieCard key={m.id} data={m} />
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchByInput;

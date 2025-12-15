import { useState, useRef } from "react";
import SearchByInput from "../components/SearchByInput";

const SearchMovies = () => {
  const searchInput = useRef("");
  const [submitted, setSubmitted] = useState(false);

  const handleClick = () => {
    if (searchInput.current.value === "") {
      alert("Enter movie or genre details");
    } else {
      setSubmitted(true);
    }
  };

  return (
    <div className="absolute top-50 text-white">
      <div className="flex m-auto">
        <input
          ref={searchInput}
          type="text"
          placeholder="Search by movie name, genre"
          className="pl-2 ml-60 mr-5 rounded-lg w-200 h-10 bg-gray-700"
        />
        <button
          className=" h-10 w-25 rounded-2xl text-lg bg-red-700 font-bold hover:bg-red-800 cursor-pointer"
          onClick={() => handleClick()}
        >
          Search
        </button>
      </div>
      {submitted && <SearchByInput inputText={searchInput} />}
    </div>
  );
};

export default SearchMovies;

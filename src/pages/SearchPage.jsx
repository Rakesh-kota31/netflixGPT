import { useState, useRef } from "react";
import SearchByInput from "../components/SearchByInput";
import { Search } from "lucide-react";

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

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleClick();
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-10 px-4">
      {/* Search Header */}
      <div className="max-w-4xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center">
          Discover <span className="text-gradient">Movies</span>
        </h1>
        
        {/* Search Bar */}
        <div className="glass-effect p-2 rounded-full flex gap-2 shadow-xl">
          <div className="flex-1 relative flex items-center">
            <Search size={20} className="absolute left-4 text-gray-400" />
            <input
              ref={searchInput}
              type="text"
              placeholder="Search by movie name, genre..."
              className="w-full pl-12 pr-4 py-4 bg-transparent text-white placeholder-gray-400 outline-none text-lg"
              onKeyPress={handleKeyPress}
            />
          </div>
          <button
            className="btn-netflix px-8 py-3 font-bold text-lg flex items-center gap-2 whitespace-nowrap"
            onClick={() => handleClick()}
          >
            <Search size={20} />
            Search
          </button>
        </div>
      </div>

      {/* Results Section */}
      {submitted && <SearchByInput inputText={searchInput} />}
    </div>
  );
};

export default SearchMovies;

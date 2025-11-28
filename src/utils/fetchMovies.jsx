import { MOVIE_SEARCH_URL, OPTIONS } from "./constants";

export const fetchMovies = async (movie_titles) => {
  const requests = movie_titles.map(async (res) => {
    const data = await fetch(
      MOVIE_SEARCH_URL +
        `?query=${encodeURIComponent(
          res
        )}&include_adult=false&language=en&page=1`,
      OPTIONS
    );
    const json = await data.json();
    return json.results[0];
  });
  const results = await Promise.all(requests);
  return results;
};

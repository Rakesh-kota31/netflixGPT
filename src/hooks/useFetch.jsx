import { useEffect } from "react";
import { MOVIE_API_URL, OPTIONS } from "../utils/constants.jsx";
import { useDispatch } from "react-redux";
import { addCategory } from "../store/movies_slice.jsx";
import { useSelector } from "react-redux";

export const useFetch = (categories) => {
  const dispatch = useDispatch();

  const movie_categories_data = useSelector((store) => store.movies);

  useEffect(() => {
    if (movie_categories_data.length === 0) {
      categories.map(async (category) => {
        const res = await fetch(MOVIE_API_URL + category, OPTIONS);
        const json = await res.json();
        dispatch(addCategory([category, json]));
      });
    }
  }, []);
};

import { useEffect } from "react";
import { MOVIE_API_URL, OPTIONS } from "../utils/constants.js";
import { useDispatch } from "react-redux";
import { addCategory } from "../store/movies_slice.js";
import { useSelector } from "react-redux";

export const useFetch = (categories) => {
  const dispatch = useDispatch();

  const movie_categories_data = useSelector((store) => store.movies);

  useEffect(() => {
    if (movie_categories_data.length === 0) {
      categories.map(async (category) => {
        console.log(category);
        const res = await fetch(MOVIE_API_URL + category, OPTIONS);
        const json = await res.json();
        console.log(json);
        dispatch(addCategory([category, json]));
      });
    }
  }, []);
};

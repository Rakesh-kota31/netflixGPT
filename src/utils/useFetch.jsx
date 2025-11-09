import { useEffect } from "react";
import { MOVIE_API_URL, OPTIONS } from "./constants.jsx";
import { useDispatch } from "react-redux";
import { addCategory } from "./movies_slice.jsx";

export const useFetch = (categories) => {

    const dispatch = useDispatch();

    useEffect(() => {
        categories.map(async (category) => {
            const res = await fetch(MOVIE_API_URL+category, OPTIONS);
            const json = await res.json();
            dispatch(addCategory([category, json]));
        })
    }, [])
}

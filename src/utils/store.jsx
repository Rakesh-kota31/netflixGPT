import { configureStore } from "@reduxjs/toolkit";
import UserinfoReducer from "./userinfo_slice.jsx";
import MovieDataReducer from "./movies_slice.jsx";

const store = configureStore({
  reducer: {
    user: UserinfoReducer,
    movies: MovieDataReducer,
  },
});

export default store;

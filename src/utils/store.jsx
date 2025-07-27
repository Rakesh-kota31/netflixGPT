import { configureStore } from "@reduxjs/toolkit";
import UserinfoReducer from "./userinfo_slice.jsx";

const store = configureStore({
  reducer: {
    user: UserinfoReducer,
  },
});

export default store;

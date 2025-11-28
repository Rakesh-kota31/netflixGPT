import { configureStore, combineReducers } from "@reduxjs/toolkit";
import UserinfoReducer from "./userinfo_slice.jsx";
import MovieDataReducer from "./movies_slice.jsx";

import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

import {
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth"]
}

const combinedReducer = combineReducers({
  auth: UserinfoReducer,
  movies: MovieDataReducer
})

const persistedReducer = persistReducer(persistConfig, combinedReducer);

export const store = configureStore({
  reducer: persistedReducer,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
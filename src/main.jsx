import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import BrowsePage from "./pages/BrowsePage";
import SignInPage from "./pages/SignInPage";
import PlayTrailer from "./components/PlayTrailer";
import ErrorPage from "./pages/ErrorPage";
import Modal from "react-modal";
import SearchPage from "./pages/SearchPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./store/store";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/", // this means root ("/")
        element: <SignInPage />,
      },
      {
        path: "/browse",
        element: (
          <ProtectedRoute>
            <BrowsePage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/search",
        element: (
          <ProtectedRoute>
            <SearchPage />
          </ProtectedRoute>
        ),
      },
    ],
    errorElement: <ErrorPage />,
  },
  {
    path: "/play/:id",
    element: (
      <ProtectedRoute>
        <PlayTrailer />
      </ProtectedRoute>
    ),
  },
]);

Modal.setAppElement("#root");

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <PersistGate persistor={persistor} loading={null}>
      <RouterProvider router={router}></RouterProvider>
    </PersistGate>
  </Provider>
);

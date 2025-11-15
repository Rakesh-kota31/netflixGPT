import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./components/App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Browse from "./components/Browse";
import Signin from "./components/Signin";
import PlayTrailer from "./components/PlayTrailer";
import ErrorPage from "./components/ErrorPage";
import Modal from "react-modal";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/", // this means root ("/")
        element: <Signin />,
      },
      {
        path: "/browse",
        element: <Browse />,
      },
    ],
    errorElement: <ErrorPage />,
  },
  {
    path: "/play/:id",
    element: <PlayTrailer />,
  },
]);

Modal.setAppElement("#root");

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router}></RouterProvider>
);

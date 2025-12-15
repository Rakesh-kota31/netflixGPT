import BrowsePage from "./pages/BrowsePage";
import SignInPage from "./pages/SignInPage";
import PlayTrailer from "./components/PlayTrailer";
import ErrorPage from "./pages/ErrorPage";
import SearchPage from "./pages/SearchPage";
import ProtectedRoute from "./components/ProtectedRoute";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Body from "./layout/Body";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Body />,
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


const App = () => {
  return (
    <RouterProvider router={router} />
  );
};

export default App;

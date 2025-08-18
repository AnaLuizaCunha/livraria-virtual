import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./RootLayout";
import Home from "./pages/Home";
import Genre from "./pages/Genre";
import BookDetails from "./pages/BookDetails";
import Login from "./pages/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/genero/:genreName",
        element: <Genre />,
      },
      {
        path: "/detalhes/:bookId",
        element: <BookDetails />,
      },
    ],
  },
  { path: "/login", element: <Login /> },
]);

export default router;

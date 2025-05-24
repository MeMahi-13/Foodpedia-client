import { createBrowserRouter } from "react-router-dom";
import AuthLayout from "../Layout/AuthLayout";
import HomeLayout from "../Layout/HomeLayout";
import AddRecipe from "../Pages/AddRecipe";
import AllRecipes from "../Pages/AllRecipes";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import MyRecipes from "../Pages/MyRecipes";
import RecipeDetails from "../Pages/RecipeDetails";
import Register from "../Pages/Register";
import PrivateRoute from "../Provider/PrivateRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      {
        index: true,
        loader: () => fetch("https://dishcovery-server-workmohima-2377-mohima-chowdhurys-projects.vercel.app/recipes"),
        element: <Home />,
      },
      {
        path: "addRecipe",
        element: (
          <PrivateRoute>
            <AddRecipe />
          </PrivateRoute>
        ),
      },
      {
        path: "/recipe/:id",
        element: <RecipeDetails />,
      },
      {
        path: "/allRecipes",
        element: <AllRecipes />,
      },
      {
        path: "/myRecipes",
        element: (
          <PrivateRoute>
            <MyRecipes />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "/auth/login",
        element: <Login />,
      },
      {
        path: "/auth/register",
        element: <Register />,
      },
    ],
  },
]);

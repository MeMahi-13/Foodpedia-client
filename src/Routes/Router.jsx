import { createBrowserRouter } from "react-router-dom";
import AuthLayout from "../Layout/AuthLayout";
import HomeLayout from "../Layout/HomeLayout";
import AddRecipe from "../Pages/AddRecipe";
import AllRecipes from "../Pages/AllRecipes";
import ForgetPassword from "../Pages/ForgetPassword";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import MyRecipes from "../Pages/MyRecipes";
import NotFound from "../Pages/NotFound";
import RecipeDetails from "../Pages/RecipeDetails";
import Register from "../Pages/Register";
import PrivateRoute from "../Provider/PrivateRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    errorElement: <NotFound />, 
    children: [
      {
        index: true,
        loader: () =>
          fetch(
            "https://dishcovery-server-workmohima-2377-mohima-chowdhurys-projects.vercel.app/recipes"
          ),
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
        path: "recipe/:id", 
        element: <RecipeDetails />,
      },
      {
        path: "allRecipes",
        element: <AllRecipes />,
      },
      {
        path: "myRecipes",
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
    errorElement: <NotFound />, 
    children: [
      {
        path: "login", 
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "forgetPassword",
        element: <ForgetPassword/>
      },
    ],
  },
  
  {
    path: "*",
    element: <NotFound />,
  },
]);

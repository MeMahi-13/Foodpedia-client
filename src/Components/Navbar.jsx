import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  return (
    <div className="navbar bg-white dark:bg-[#1B4332] shadow-md px-4 text-[#2E7D32] dark:text-[#bbe1a5] transition-colors duration-300">
      
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h10m-10 6h16" />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-10 p-2 shadow bg-base-100 dark:bg-[#2D6A4F] rounded-box w-52"
          >
            <li><Link to="/" className="hover:text-green-700">Home</Link></li>
            <li><Link to="/allRecipes" className="hover:text-green-700">All Recipes</Link></li>
            <li><Link to="/addRecipe" className="hover:text-green-700">Add Recipe</Link></li>
            <li><Link to="/myRecipes" className="hover:text-green-700">My Recipes</Link></li>
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-2xl font-extrabold tracking-tight text-[#2E7D32] dark:text-[#ffffff]">
          Foodpedia
        </Link>
      </div>

      {/* Navbar Center */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-medium">
          <li><Link to="/" className="hover:bg-green-700 hover:text-white">Home</Link></li>
          <li><Link to="/allRecipes" className="hover:bg-green-700 hover:text-white">All Recipes</Link></li>
          <li><Link to="/addRecipe" className="hover:bg-green-700 hover:text-white">Add Recipe</Link></li>
          <li><Link to="/myRecipes" className="hover:bg-green-700 hover:text-white">My Recipes</Link></li>
        </ul>
      </div>

      {/* Navbar End */}
      <div className="navbar-end flex items-center gap-3">
        <ThemeToggle />

        {user ? (
          <>
            <div className="tooltip tooltip-bottom" data-tip={user.displayName || "User"}>
              <img
                src={user.photoURL || "https://i.ibb.co/4pDNDk1/avatar.png"}
                alt="Profile"
                className="w-10 h-10 rounded-full border-2 border-green-600"
              />
            </div>
            <button
              onClick={logOut}
              className="btn btn-sm bg-red-500 hover:bg-red-600 text-white"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/auth/login"
              className="btn btn-sm bg-[#2fa40b] hover:bg-[#256b0a] text-white"
            >
              Login
            </Link>
            <Link
              to="/auth/register"
              className="btn btn-sm border border-[#2fa40b] hover:bg-[#2fa40b] hover:text-white text-[#2fa40b]"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;

import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  

  return (
    <div className="navbar bg-white text-[#33ba0a] dark:bg-black shadow-sm px-4">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            <li><Link to="/">Home</Link></li>
            <li><Link to="/allRecipes">All Recipes</Link></li>
            <li><Link to="/addRecipe">Add Recipe</Link></li>
            <li><Link to="/myRecipes">My Recipes</Link></li>
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl font-bold">Foodpedia</Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/allRecipes">All Recipes</Link></li>
          <li><Link to="/addRecipe">Add Recipe</Link></li>
          <li><Link to="/myRecipes">My Recipes</Link></li>
        </ul>
      </div>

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
            <button onClick={logOut} className="btn btn-sm bg-red-500 text-white hover:bg-red-600">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/auth/login" className="btn btn-sm bg-[#2fa40b] text-white">Login</Link>
            <Link to="/auth/register" className="btn btn-sm border border-[#2fa40b] text-[#2fa40b]">Register</Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;

import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useTitle from '../Components/useTitle';

const AllRecipes = () => {
  useTitle("Foodpedia | AllRecipe");

  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [cuisineFilter, setCuisineFilter] = useState("All");
  const location = useLocation(); // 🔁 Use location to re-trigger on route change

  // 🔄 Fetch on mount or route change
  useEffect(() => {
    fetch('https://dishcovery-server-workmohima-2377-mohima-chowdhurys-projects.vercel.app/recipes')
      .then(res => res.json())
      .then(data => {
        const sorted = data.sort((a, b) => (b.likes || 0) - (a.likes || 0));
        setRecipes(sorted);
      })
      .catch(err => console.error("Fetch error:", err));
  }, [location.pathname]); // 🔁 ensures fetch on navigation to this page

  // 🔍 Filter by cuisine
  useEffect(() => {
    if (cuisineFilter === "All") {
      setFilteredRecipes(recipes);
    } else {
      const filtered = recipes.filter(
        recipe => recipe?.cuisine?.toLowerCase() === cuisineFilter.toLowerCase()
      );
      setFilteredRecipes(filtered);
    }
  }, [cuisineFilter, recipes]);

  return (
    <section className="dark:bg-black px-6 md:px-20 py-12 bg-[#F9FFF3] min-h-screen">
      <h1 className="text-4xl font-bold text-center text-[#2E7D32] mb-6">All Recipes</h1>

      {/* Filter Dropdown */}
      <div className="mb-8 text-right">
        <select
          value={cuisineFilter}
          onChange={(e) => setCuisineFilter(e.target.value)}
          className="px-4 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#2e2e2e] text-black dark:text-white"
        >
          <option value="All">All Cuisines</option>
          <option value="Italian">Italian</option>
          <option value="Mexican">Mexican</option>
          <option value="Indian">Indian</option>
          <option value="Chinese">Chinese</option>
          <option value="Others">Others</option>
        </select>
      </div>

      {/* Recipes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredRecipes.length === 0 ? (
          <p className="text-center text-gray-600 dark:text-gray-300 col-span-full">No recipes found.</p>
        ) : (
          filteredRecipes.map((recipe) => (
            <div
              key={recipe._id}
              className="bg-white dark:bg-[#2e2e2e] rounded-lg shadow-lg p-4 flex flex-col justify-between"
            >
              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-40 object-cover rounded-md mb-3"
              />
              <h3 className="text-xl font-semibold text-[#33691E] dark:text-[#AED581]">{recipe.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">❤️ Likes: {recipe.likes}</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">🕒 Time: {recipe.prepTime} mins</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">🍽️ Cuisine: {recipe.cuisine}</p>

              <Link to={`/recipe/${recipe._id}`} className="mt-4">
                <button className="w-full bg-[#388E3C] text-white py-2 rounded hover:bg-[#2E7D32] transition">
                  See Details
                </button>
              </Link>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default AllRecipes;

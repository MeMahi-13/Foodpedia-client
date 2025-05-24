import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import useTitle from '../Components/useTitle';

const AllRecipes = () => {
      useTitle("Foodpedia | AllRecipe");
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
  fetch('https://dishcovery-server-workmohima-2377-mohima-chowdhurys-projects.vercel.app/recipes') 
    .then(res => res.json())
    .then(data => {
      
      const sorted = data.sort((a, b) => (b.likes || 0) - (a.likes || 0));
      setRecipes(sorted);
    })
    .catch(err => console.error(err));
}, []);



  return (
    <section className=" dark:bg-black px-6 md:px-20 py-12 bg-[#F9FFF3] min-h-screen">
      <h1 className="text-4xl font-bold text-center text-[#2E7D32] mb-10">All Recipes</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {recipes.map((recipe) => (
          <div
            key={recipe._id}
            className="bg-white rounded-lg shadow-lg p-4 flex flex-col justify-between"
          >
            <img
              src={recipe.image}
              alt={recipe.name}
              className="w-full h-40 object-cover rounded-md mb-3"
            />
            <h3 className="text-xl font-semibold text-[#33691E]">{recipe.title}</h3>
            <p className="text-sm text-gray-600">❤️ Likes: {recipe.likes}</p>
            <p className="text-sm text-gray-600">🕒 Time: {recipe.prepTime} mins</p>

            <Link to={`/recipe/${recipe._id}`} className="mt-4">
              <button className="w-full bg-[#388E3C] text-white py-2 rounded hover:bg-[#2E7D32] transition">
                See Details
              </button>
            </Link>
          </div>
        ))}
      </div>
      
    </section>
  );
};

export default AllRecipes;

import { useContext, useEffect, useState } from "react";
import Swal from "sweetalert2";
import UpdateRecipeModal from "../Components/UpdateRecipeModal";
import useTitle from "../Components/useTitle";
import { AuthContext } from "../Context/AuthContext";

const MyRecipes = () => {
      useTitle("Foodpedia | MyRecipes");
  const { user } = useContext(AuthContext);
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  
  useEffect(() => {
    if (user?.email) {
      fetch(`https://dishcovery-server-workmohima-2377-mohima-chowdhurys-projects.vercel.app/recipes?email=${user.email}`)
        .then(res => res.json())
        .then(data => setRecipes(data));
    }
  }, [user]);


  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This recipe will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then(result => {
      if (result.isConfirmed) {
        fetch(`https://dishcovery-server-workmohima-2377-mohima-chowdhurys-projects.vercel.app/recipes/${id}`, { method: "DELETE" })
          .then(res => res.json())
          .then(() => {
            setRecipes(prev => prev.filter(r => r._id !== id));
            Swal.fire("Deleted!", "Your recipe has been deleted.", "success");
          });
      }
    });
  };

  
  const handleUpdateRecipe = (updatedData) => {
    fetch(`https://dishcovery-server-workmohima-2377-mohima-chowdhurys-projects.vercel.app/recipes/${selectedRecipe._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    })
      .then(res => res.json())
      .then(() => {
        Swal.fire("Updated!", "Recipe updated successfully.", "success");
        setSelectedRecipe(null);
    
        fetch(`https://dishcovery-server-workmohima-2377-mohima-chowdhurys-projects.vercel.app/recipes?email=${user.email}`)
          .then(res => res.json())
          .then(data => setRecipes(data));
      });
  };

  return (
    <div className="bg-green-100 dark:bg-base-200">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 p-5">
      {recipes.map(recipe => (
        <div key={recipe._id} className="card bg-white text-black dark:text-white dark:bg-gray-800 p-5 rounded shadow">
          <img src={recipe.image} className="h-40 w-full object-cover rounded mb-3" alt={recipe.title} />
          <h2 className="text-xl font-bold">{recipe.title}</h2>
          <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
          <p><strong>Instructions:</strong> {recipe.instructions}</p>
          <p><strong>Cuisine:</strong> {recipe.cuisine}</p>
          <p><strong>Prep Time:</strong> {recipe.prepTime} mins</p>
          <p><strong>Category:</strong> {Array.isArray(recipe.categories) ? recipe.categories.join(", ") : recipe.categories}</p>
          <p><strong>Likes:</strong> {recipe.likes}</p>

          <div className="mt-3 flex justify-between">
            <button className="btn btn-warning" onClick={() => setSelectedRecipe(recipe)}>Update</button>
            <button className="btn btn-error" onClick={() => handleDelete(recipe._id)}>Delete</button>
          </div>
        </div>
      ))}

  
      <UpdateRecipeModal
        isOpen={!!selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
        recipe={selectedRecipe}
        onSubmit={handleUpdateRecipe}
      />
    </div>
    </div>
  );
};

export default MyRecipes;

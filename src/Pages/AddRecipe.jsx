import { useContext } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import useTitle from "../Components/useTitle";
import { AuthContext } from "../Context/AuthContext";

const AddRecipe = () => {
    useTitle("Foodpedia | AddRecipe");
  const { user } = useContext(AuthContext); 
  const navigate = useNavigate();

  const handleAddRecipe = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    const newRecipe = Object.fromEntries(formData.entries());
    newRecipe.categories = Array.from(
      form.querySelectorAll('input[name="categories"]:checked')
    ).map((cb) => cb.value);
    newRecipe.email = user?.email;
    newRecipe.prepTime = parseInt(newRecipe.prepTime) || 0;
    newRecipe.likes = parseInt(newRecipe.likes) || 0;

    fetch("https://dishcovery-server-workmohima-2377-mohima-chowdhurys-projects.vercel.app/recipes", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newRecipe),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your Recipe Added Successfully",
            showConfirmButton: false,
            timer: 1500,
          });
          form.reset();
          navigate("/myRecipes");
        }
      });
  };

  return (
    <div className="bg-green-100 dark:bg-gray-900 min-h-screen p-5">
      <div className="max-w-5xl mx-auto my-10 p-5 bg-white dark:bg-gray-800 text-black dark:text-white rounded-lg shadow-md">
        <h1 className="text-center text-4xl font-bold mb-2">
          Got a Dish? Let Others Taste It Too!
        </h1>
        <h3 className="text-center mb-6 text-lg text-gray-600 dark:text-gray-300">
          Fill in the details below to add your delicious recipe!
        </h3>

        <form onSubmit={handleAddRecipe} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <fieldset className="border border-gray-300 dark:border-gray-600 rounded p-2">
            <legend className="text-sm px-2 text-gray-700 dark:text-gray-300">Recipe Title</legend>
            <input
              type="text"
              name="title"
              className="input bg-blue-50 border border-black  input-bordered w-full dark:bg-gray-700 dark:text-white"
              placeholder="Enter recipe title"
              required
            />
          </fieldset>

          <fieldset className="border border-gray-300 dark:border-gray-600 rounded p-2">
            <legend className="text-sm px-2 text-gray-700 dark:text-gray-300">Description</legend>
            <input
              type="text"
              name="description"
              className="input bg-blue-50 border border-black  input-bordered w-full dark:bg-gray-700 dark:text-white"
              placeholder="Short description"
              required
            />
          </fieldset>

          <fieldset className="md:col-span-2 border border-gray-300 dark:border-gray-600 rounded p-2">
            <legend className="text-sm px-2 text-gray-700 dark:text-gray-300">Ingredients</legend>
            <textarea
              name="ingredients"
              className="bg-blue-50 border border-black  textarea textarea-bordered w-full dark:bg-gray-700 dark:text-white"
              placeholder="List ingredients..."
              required
            ></textarea>
          </fieldset>

          <fieldset className="md:col-span-2 border border-gray-300 dark:border-gray-600 rounded p-2">
            <legend className="text-sm px-2 text-gray-700 dark:text-gray-300">Instructions</legend>
            <textarea
              name="instructions"
              className="bg-blue-50 border border-black  textarea textarea-bordered w-full dark:bg-gray-700 dark:text-white"
              placeholder="Write cooking steps..."
              required
            ></textarea>
          </fieldset>

          <fieldset className="border border-gray-300 dark:border-gray-600 rounded p-2">
            <legend className="text-sm px-2 text-gray-700 dark:text-gray-300">Cuisine Type</legend>
            <select
              name="cuisine"
              className="bg-blue-50 border border-black  select select-bordered w-full dark:bg-gray-700 dark:text-white"
              required
            >
              <option value="">Select Cuisine</option>
              <option value="Italian">Italian</option>
              <option value="Mexican">Mexican</option>
              <option value="Indian">Indian</option>
              <option value="Chinese">Chinese</option>
              <option value="American">American</option>
              <option value="French">French</option>
              <option value="Korean">Korean</option>
              <option value="Other">Other</option>
            </select>
          </fieldset>

          <fieldset className="border border-gray-300 dark:border-gray-600 rounded p-2">
            <legend className="text-sm px-2 text-gray-700 dark:text-gray-300">
              Preparation Time (in minutes)
            </legend>
            <input
            
              type="number"
              name="prepTime"
              className="input bg-blue-50 border border-black input-bordered w-full dark:bg-gray-700 dark:text-white"
              placeholder="e.g. 30"
              required
            />
          </fieldset>

          <fieldset className="md:col-span-2 border border-gray-300 dark:border-gray-600 rounded p-2">
            <legend className="text-sm px-2 text-gray-700 dark:text-gray-300">Categories</legend>
            <div className="flex flex-wrap gap-4">
              {["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"].map((cat) => (
                <label key={cat} className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                  <input
                    type="checkbox"
                    name="categories"
                    value={cat}
                    className="bg-blue-50 border checked:bg-green-600 checked:border-green-600 border-black  checkbox checkbox-sm"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="border border-gray-300 dark:border-gray-600 rounded p-2">
            <legend className="text-sm px-2 text-gray-700 dark:text-gray-300">Like Count</legend>
            <input
              type="number"
              name="likes"
              className="bg-blue-50 border border-black  input input-bordered w-full dark:bg-gray-700 dark:text-white"
              value={0}
              readOnly
            />
          </fieldset>

          <fieldset className="border border-gray-300 dark:border-gray-600 rounded p-2">
            <legend className="text-sm px-2 text-gray-700 dark:text-gray-300">Image URL</legend>
            <input
              type="text"
              name="image"
              className=" bg-blue-50 border border-black input input-bordered w-full dark:bg-gray-700 dark:text-white"
              placeholder="Paste image URL here"
              required
            />
          </fieldset>

          <button
            type="submit"
            className="btn w-full mt-6 md:col-span-2 bg-pink-700 hover:bg-pink-800 text-white dark:bg-pink-600 dark:hover:bg-pink-700"
          >
            Add Recipe
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddRecipe;

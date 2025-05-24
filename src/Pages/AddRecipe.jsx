import { useContext } from "react";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import { AuthContext } from "../Context/AuthContext";

const AddRecipe = () => {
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
    <div className="max-w-5xl mx-auto my-10 p-5 bg-white text-black dark:bg-black dark:text-white rounded-lg shadow-md">
      <h1 className="text-center text-4xl font-bold mb-2">
        Got a Dish? Let Others Taste It Too!
      </h1>
      <h3 className="text-center mb-6 text-lg text-gray-500 dark:text-gray-400">
        Fill in the details below to add your delicious recipe!
      </h3>

      <form
        onSubmit={handleAddRecipe}
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Recipe Title</legend>
          <input
            type="text"
            name="title"
            className="input"
            placeholder="Enter recipe title"
            required
          />
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Description</legend>
          <input
            type="text"
            name="description"
            className="input"
            placeholder="Short description"
            required
          />
        </fieldset>

        <fieldset className="fieldset md:col-span-2">
          <legend className="fieldset-legend">Ingredients</legend>
          <textarea
            name="ingredients"
            className="textarea w-full"
            placeholder="List ingredients..."
            required
          ></textarea>
        </fieldset>

        <fieldset className="fieldset md:col-span-2">
          <legend className="fieldset-legend">Instructions</legend>
          <textarea
            name="instructions"
            className="textarea w-full"
            placeholder="Write cooking steps..."
            required
          ></textarea>
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Cuisine Type</legend>
          <select name="cuisine" className="select w-full" required>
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

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Preparation Time (in minutes)</legend>
          <input
            type="number"
            name="prepTime"
            className="input"
            placeholder="e.g. 30"
            required
          />
        </fieldset>

        <fieldset className="fieldset md:col-span-2">
          <legend className="fieldset-legend">Categories</legend>
          <div className="flex flex-wrap gap-4">
            {["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"].map((cat) => (
              <label key={cat} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="categories"
                  value={cat}
                  className="checkbox"
                />
                <span>{cat}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Like Count</legend>
          <input
            type="number"
            name="likes"
            className="input"
            value={0}
            readOnly
          />
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">Image URL</legend>
          <input
            type="text"
            name="image"
            className="input"
            placeholder="Paste image URL here"
            required
          />
        </fieldset>

        <button
          type="submit"
          className="btn w-full mt-6 bg-pink-700 text-white hover:bg-pink-800 md:col-span-2"
        >
          Add Recipe
        </button>
      </form>
    </div>
  );
};

export default AddRecipe;

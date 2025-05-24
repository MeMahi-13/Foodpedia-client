
const categoryOptions = ["Vegan", "Dessert", "Quick", "Healthy", "Dinner", "Snack"]; // Example categories

const UpdateRecipeModal = ({ isOpen, onClose, recipe, onSubmit }) => {
  if (!isOpen || !recipe) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    const updated = {
      title: form.title.value,
      ingredients: form.ingredients.value,
      instructions: form.instructions.value,
      cuisine: form.cuisine.value,
      prepTime: parseInt(form.prepTime.value),
      categories: Array.from(form.querySelectorAll('input[name="categories"]:checked')).map(
        (input) => input.value
      ),
    };

    onSubmit(updated);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 p-6 rounded w-full max-w-md relative shadow-lg">
        <button
          className="absolute top-2 right-2 text-xl text-gray-600 hover:text-red-500"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✖
        </button>
        <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Update Recipe</h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
            <input
              className="input bg-blue-50 text-black input-bordered w-full dark:bg-gray-800 dark:text-white"
              name="title"
              id="title"
              defaultValue={recipe.title}
              required
            />
          </div>

          <div>
            <label htmlFor="ingredients" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Ingredients</label>
            <textarea
              className="textarea textarea-bordered w-full bg-blue-50 text-black dark:bg-gray-800 dark:text-white"
              name="ingredients"
              id="ingredients"
              defaultValue={recipe.ingredients}
              required
            />
          </div>

          <div>
            <label htmlFor="instructions" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Instructions</label>
            <textarea
              className="textarea textarea-bordered w-full bg-blue-50 text-black dark:bg-gray-800 dark:text-white"
              name="instructions"
              id="instructions"
              defaultValue={recipe.instructions}
              required
            />
          </div>

          <div>
            <label htmlFor="cuisine" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Cuisine</label>
            <input
              className="input input-bordered w-full bg-blue-50 text-black dark:bg-gray-800 dark:text-white"
              name="cuisine"
              id="cuisine"
              defaultValue={recipe.cuisine}
              required
            />
          </div>

          <div>
            <label htmlFor="prepTime" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Preparation Time (minutes)</label>
            <input
              className="input input-bordered w-full bg-blue-50 text-black dark:bg-gray-800 dark:text-white"
              name="prepTime"
              id="prepTime"
              type="number"
              min="1"
              defaultValue={recipe.prepTime}
              required
            />
          </div>

          <div>
            <label className="block font-medium text-gray-700 dark:text-gray-300 mb-2">Categories (Select multiple)</label>
            <div className="grid grid-cols-2 gap-2">
              {categoryOptions.map(cat => (
                <label key={cat} className="inline-flex items-center space-x-2 text-sm text-gray-800 dark:text-gray-200">
                  <input
                    type="checkbox"
                    name="categories"
                    value={cat}
                    defaultChecked={
                      Array.isArray(recipe.categories)
                        ? recipe.categories.includes(cat)
                        : recipe.categories?.split?.(",").includes(cat)
                    }
                    className="checkbox checked:bg-green-600 checked:border-green-600  checkbox-sm border-2"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <button className="btn btn-primary w-full" type="submit">Update</button>
        </form>
      </div>
    </div>
  );
};

export default UpdateRecipeModal;

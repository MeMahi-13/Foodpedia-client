import { Fade } from "react-awesome-reveal";
import { useLoaderData } from "react-router";
import Banner from "../Components/Banner";
import RecipeCard from "../Components/RecipeCard";

const Home = () => {
  const recipes = useLoaderData();
  console.log(recipes);

  return (
    <div className="bg-white text-black dark:bg-blue-950 dark:text-white px-4 py-6">
        <Banner/>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <Fade direction="up" triggerOnce key={recipe._id}>
            <RecipeCard recipe={recipe} />
          </Fade>
        ))}
      </div>
      <section className="py-12 px-6 md:px-20 bg-[#E8F5E9] text-center">
  <h2 className="text-3xl font-bold text-[#2E7D32] mb-6">Why Choose Our Recipe Book?</h2>
  <p className="max-w-3xl mx-auto text-gray-700 mb-8">
    We believe food connects people! From home cooks to professional chefs, everyone contributes their unique flavor.
  </p>
  <div className="flex justify-center gap-10 flex-wrap">
    <div className="bg-white p-6 rounded-lg shadow-md w-60">
      <h3 className="text-xl font-semibold text-[#388E3C]">330+ Chefs</h3>
      <p>Our community is growing every day!</p>
    </div>
    <div className="bg-white p-6 rounded-lg shadow-md w-60">
      <h3 className="text-xl font-semibold text-[#388E3C]">Verified Recipes</h3>
      <p>Every recipe is tested and reviewed.</p>
    </div>
    <div className="bg-white p-6 rounded-lg shadow-md w-60">
      <h3 className="text-xl font-semibold text-[#388E3C]">Easy to Use</h3>
      <p>Clean design and fast search experience.</p>
    </div>
  </div>
</section>

    </div>
  );
};

export default Home;

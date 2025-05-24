import { Fade } from "react-awesome-reveal";
import { useLoaderData } from "react-router";
import Banner from "../Components/Banner";
import RecipeCard from "../Components/RecipeCard";

const Home = () => {
  const recipes = useLoaderData();
  console.log(recipes);

  return (
    <div className="bg-white text-black dark:bg-[#2e3130] dark:text-white">
      <Banner />
      <div>
        <div className="p-5 my-5">
            <h1 className="font-bold text-4xl text-center px-5 mx-10">Discover Every Flavor</h1>
  <p className="text-center">Find your next favorite dish from our growing collection of flavorful recipes.</p>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe) => (
            <Fade direction="up" triggerOnce key={recipe._id}>
              <RecipeCard recipe={recipe} />
            </Fade>
          ))}
        </div>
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

      <section className="py-16 px-6 md:px-20 bg-[#123524] text-white text-center">
  <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-[#A5D6A7]">Join Our Cooking Community</h2>
  <p className="max-w-2xl mx-auto text-gray-200 mb-10">
    Become a part of a passionate group of food lovers who share, review, and inspire with every bite.
  </p>

  <div className="flex flex-wrap justify-center gap-8">
    <div className="bg-[#1b402b] p-6 rounded-lg shadow-md w-64 hover:scale-105 transition-transform">
      <h3 className="text-xl font-semibold text-[#C8E6C9] mb-2">Share Your Recipes</h3>
      <p>Upload your special dishes and inspire others!</p>
    </div>
    <div className="bg-[#1b402b] p-6 rounded-lg shadow-md w-64 hover:scale-105 transition-transform">
      <h3 className="text-xl font-semibold text-[#C8E6C9] mb-2">Rate & Review</h3>
      <p>Help others discover great meals by sharing your feedback.</p>
    </div>
    <div className="bg-[#1b402b] p-6 rounded-lg shadow-md w-64 hover:scale-105 transition-transform">
      <h3 className="text-xl font-semibold text-[#C8E6C9] mb-2">Get Featured</h3>
      <p>Top-rated recipes and chefs get spotlighted regularly.</p>
    </div>
  </div>

  <div className="mt-10">
    <button className="bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-semibold py-3 px-6 rounded-full transition-shadow hover:shadow-lg">
      Start Sharing Now
    </button>
  </div>
</section>


    </div>
  );
};

export default Home;

import { BadgeCheck, ChefHat, Compass } from "lucide-react";
import { Fade } from "react-awesome-reveal";
import { Link, useLoaderData } from "react-router-dom"; // fixed typo from 'react-router'
import Banner from "../Components/Banner";
import RecipeCard from "../Components/RecipeCard";
import useTitle from "../Components/useTitle";

const Home = () => {
      useTitle("Foodpedia | Home");
  const recipes = useLoaderData();

  // Get top 6 recipes by likes
  const topRecipes = [...recipes]
    .sort((a, b) => b.likes - a.likes)
    .slice(0, 6);

  return (
    <div className="bg-white text-black dark:bg-[#1c1f1d] dark:text-white transition-all duration-500">
      <Banner />

      {/* Discover Section */}
      <div className="p-5 my-10 text-center">
        <h1 className="font-bold text-4xl md:text-5xl mb-4 text-[#2E7D32] dark:text-[#A5D6A7] transition-colors">
          Discover Every Flavor
        </h1>
        <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          Find your next favorite dish from our growing collection of flavorful recipes.
        </p>
      </div>

      {/* Top Recipes Grid */}
      <div className="px-6 md:px-20 mb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {topRecipes.map((recipe) => (
            <Fade direction="up" triggerOnce key={recipe._id}>
              <RecipeCard recipe={recipe} />
            </Fade>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/allRecipes">
            <button className="btn bg-green-600">See All Recipes</button>
          </Link>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <section className="py-20 px-6 md:px-20 bg-[#E8F5E9] dark:bg-[#36704d] text-center transition-all duration-500">
        <h2 className="text-3xl font-bold text-[#2E7D32] dark:text-[#A5D6A7] mb-6">
          Why Choose Our Recipe Book?
        </h2>
        <p className="max-w-3xl mx-auto text-gray-700 dark:text-gray-300 mb-10">
          We believe food connects people! From home cooks to professional chefs, everyone contributes their unique flavor.
        </p>
        <div className="flex justify-center gap-10 flex-wrap">
          {[
            {
              title: "330+ Chefs",
              desc: "Our community is growing every day!",
              icon: <ChefHat className="w-10 h-10 text-[#2E7D32] dark:text-[#eaff00] mb-4 mx-auto" />,
            },
            {
              title: "Verified Recipes",
              desc: "Every recipe is tested and reviewed.",
              icon: <BadgeCheck className="w-10 h-10 text-[#2E7D32] dark:text-[#eaff00] mb-4 mx-auto" />,
            },
            {
              title: "Easy to Use",
              desc: "Clean design and fast search experience.",
              icon: <Compass className="w-10 h-10 text-[#2E7D32] dark:text-[#eaff00] mb-4 mx-auto" />,
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-[#68cb61] text-black dark:text-white p-6 rounded-3xl shadow-md w-60 transition-colors"
            >
              {item.icon}
              <h3 className="text-xl font-bold text-[#2E7D32] dark:text-[#eaff00] mb-2">
                {item.title}
              </h3>
              <p className="text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Community Section */}
      <section className="py-16 px-6 md:px-20 bg-[#4c8249] dark:bg-[#c8e6c9] text-white dark:text-[#1a3b2e] text-center transition-all duration-500">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-white dark:text-[#1B5E20]">
          Join Our Cooking Community
        </h2>
        <p className="max-w-2xl mx-auto text-gray-200 dark:text-[#2e7d32] mb-10">
          Become a part of a passionate group of food lovers who share, review, and inspire with every bite.
        </p>

        <div className="flex flex-wrap justify-center gap-8">
          {[
            { title: "Share Your Recipes", desc: "Upload your special dishes and inspire others!" },
            { title: "Rate & Review", desc: "Help others discover great meals by sharing your feedback." },
            { title: "Get Featured", desc: "Top-rated recipes and chefs get spotlighted regularly." }
          ].map((item, index) => (
            <div
              key={index}
              className="bg-[#1b402b] dark:bg-white dark:text-[#1a3b2e] p-6 rounded-lg shadow-md w-64 hover:scale-105 transition-transform"
            >
              <h3 className="text-xl font-semibold text-[#C8E6C9] dark:text-[#2e7d32] mb-2">
                {item.title}
              </h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

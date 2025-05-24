import { Link } from "react-router";
import { Typewriter } from "react-simple-typewriter";

const Banner = () => {
  return (
    <div className="relative bg-[#E7FFB5] dark:bg-[#33691E] overflow-hidden min-h-[90vh] flex items-center px-6 md:px-20">
      
      <svg
        className="absolute top-0 left-0 w-full h-full z-0 opacity-30"
        viewBox="0 0 1440 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,160 C160,100 320,200 480,160 C640,120 900,-100 960,80 C1190,120 1400,380 1440,240"
          stroke="#5C944B"
          strokeWidth="3"
          strokeDasharray="10 10"
        />
      </svg>

      
      <div className="z-10 flex flex-col md:flex-row items-center justify-between w-full gap-12">
        {/* Text */}
        <div className="md:w-1/2 text-left space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#1B5E20] dark:text-white leading-tight">
            Craving something fun?
          </h1>
          <p className="text-4xl font-bold text-[#4CAF50] dark:text-yellow-200">
            <Typewriter
              words={['Spice it up!', 'Bake your day!', 'Cook, Eat, Share!']}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-100">
            Discover delicious recipes, connect with passionate chefs, and share your creations with the world!
          </p>
         <Link to="/allRecipes"> <button className=" mt-4 px-6 py-3 bg-[#388E3C] hover:bg-[#2E7D32] dark:hover:bg-yellow-300 dark:bg-white dark:text-green-700 text-white font-semibold rounded-xl shadow-md transition-all duration-300">
            Explore Recipes
          </button></Link>
        </div>

        {/* Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="https://i.ibb.co/zVHNznS8/pexels-vietrov-851029180-29625643.jpg"
            alt="Fun Dish"
            className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-[10px] border-yellow-300 shadow-2xl transform hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;

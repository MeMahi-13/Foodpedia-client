import { Typewriter } from "react-simple-typewriter";

const Banner = () => {
  return (
    <div className="relative bg-[#E7FFB5] dark:bg-[#33691E] overflow-hidden min-h-[90vh] flex items-center px-6 md:px-20">
      
    
      <svg
        className="absolute top-0 left-0 w-full h-full z-0"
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

      <div className=" flex absolute top-100  left-1/3 p-5 transform -translate-x-1/2 text-center z-10">
        <p className="rounded-full py-3 bg-yellow-300 text-lg md:text-3xl m-10 w-1/2 font-semibold text-[#33691E] dark:text-white">
          👨‍🍳 330+ chefs<br></br> cooking worldwide!
        </p>
        <p className=" rounded-full py-3 bg-yellow-300 text-lg md:text-3xl m-10 w-1/2 font-semibold text-[#33691E] dark:text-white"> Get all the <br></br>recipes here 🍲</p>
      </div>

      <div className="z-10 flex flex-col md:flex-row items-center justify-between w-full gap-12">
        
        <div className="md:w-1/2 text-left space-y-4">
          <h1 className="text-4xl mb-50 md:text-5xl font-extrabold text-[#1B5E20] dark:text-white leading-tight">
            Craving something fun?
            <br />
            <span className="text-[#4CAF50]">
              <Typewriter
                words={['Spice it up!', 'Bake your day!', 'Cook, Eat, Share!']}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </h1>
        </div>

        <div className="md:w-1/2 flex justify-center">
          <img
            src="https://i.ibb.co/zVHNznS8/pexels-vietrov-851029180-29625643.jpg"
            alt="Fun Dish"
            className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-8 border-yellow-300 shadow-2xl transform hover:scale-105 transition-transform duration-500"
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;

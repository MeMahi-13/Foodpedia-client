import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-black dark:bg-[#2e3130] dark:text-white px-6 transition-all">
      <AlertTriangle className="w-20 h-20 text-red-500 dark:text-yellow-400 mb-6" />
      <h1 className="text-5xl font-extrabold mb-4 text-center">Oops! Something went wrong.</h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 text-center max-w-xl">
        The page you’re looking for doesn’t exist or has been moved. Let’s get you back on track.
      </p>
      <Link
        to="/"
        className="bg-[#2E7D32] hover:bg-[#1B5E20] dark:bg-[#4caf50] dark:hover:bg-[#2e7d32] text-white font-semibold py-3 px-6 rounded-full shadow-md transition duration-300"
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;

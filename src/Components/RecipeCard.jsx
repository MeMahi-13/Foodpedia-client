import { Link } from 'react-router-dom';

const RecipeCard = ({ recipe }) => {
  const {
    _id,
    title,
    image,
    cuisine,
    likes = 0,
  } = recipe;

  const placeholderImg = "https://i.ibb.co/8LM63D2M/img-placeholder.png";

  return (
    <div className="w-full max-w-sm mx-auto my-7">
      <div className="relative h-[320px] rounded-xl overflow-hidden shadow-md bg-base-100">
        
        <img
          src={image || placeholderImg}
          alt={title}
          className="w-full h-full object-cover brightness-90"
        />

        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent text-white p-4">
          <h2 className="text-lg font-bold truncate">{title}</h2>
          <p className="text-sm">Cuisine: <span className="italic">{cuisine || "N/A"}</span></p>
          <p className="text-sm">❤️ {likes} Likes</p>
          <Link to={`/recipe/${_id}`}>
            <button className="mt-2 btn btn-sm bg-yellow-600 hover:bg-green-700 text-white">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;

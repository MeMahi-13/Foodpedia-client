import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useTitle from "../Components/useTitle";

const RecipeDetails = () => {
        useTitle("Foodpedia | RecipeDetails");
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [likeCount, setLikeCount] = useState(0);
    const [liked, setLiked] = useState(false);

    useEffect(() => {
        fetch(`https://dishcovery-server-workmohima-2377-mohima-chowdhurys-projects.vercel.app/recipes/${id}`)
            .then(res => res.json())
            .then(data => {
                setRecipe(data);
                setLikeCount(data.likes || 0);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    const handleLike = () => {
        if (liked) return;

        const newLikes = likeCount + 1;
        setLikeCount(newLikes);
        setLiked(true);

        fetch(`https://dishcovery-server-workmohima-2377-mohima-chowdhurys-projects.vercel.app/recipes/${id}/like`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ likes: newLikes })
        }).catch(err => {
            console.error("Failed to update like count", err);
            setLiked(false);
            setLikeCount(likeCount);
        });
    };


    if (loading) return <div className="text-center mt-20">Loading recipe details...</div>;
    if (!recipe) return <div className="text-center mt-20 text-red-500">Recipe not found.</div>;


    const steps = recipe.instructions?.split(/\n+/).filter(step => step.trim() !== "");

    return (
        <div className="my-10 max-w-4xl mx-auto p-6 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded shadow-lg">
            <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full max-h-[400px] object-cover rounded mb-6 my-5"
            />

            <h2 className="text-4xl font-bold mb-4">{recipe.title}</h2>

            <div className="flex items-center gap-5 mb-4">
                <p className="text-xl font-medium">❤️ Likes: {likeCount}</p>
                <button
                    onClick={handleLike}
                    className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded transition"
                >
                    Like
                </button>
            </div>
            <div className="flex gap-10">
                <p className="border-3 rounded-md p-2 border-amber-400 "><strong>Cuisine:</strong> {recipe.cuisine}</p>
                <p className=" rounded-md border-3 border-green-400 p-2"><strong>Preparation Time:</strong> {recipe.prepTime}
                    minutes</p>
            </div>

            <h3 className="mt-6 font-semibold text-xl">🧂 Ingredients</h3>
            <ul className=" mb-6">
                {Array.isArray(recipe.ingredients)
                    ? recipe.ingredients.map((item, id) => <li key={id}>{item}</li>)
                    : <li>{recipe.ingredients}</li>}
            </ul>

            <h3 className="mt-6 font-semibold text-xl">👨‍🍳 Instructions</h3>
            <div className="grid gap-4 mt-4">
                {steps?.length > 0 ? (
                    steps.map((step, idx) => (
                        <div
                            key={idx}
                            className="bg-gray-100 dark:bg-gray-800 p-4 rounded shadow-sm border-l-4 border-pink-500"
                        >
                            <strong>Step</strong><b> {step}</b>
                        </div>
                    ))
                ) : (
                    <p>No instructions provided.</p>
                )}
            </div>
        </div>
    );
};

export default RecipeDetails;

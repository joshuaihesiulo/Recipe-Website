
function RecipeCard({ recipe }) {
  const difficultyColor = {
    Easy: "bg-green-100 text-green-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Hard: "bg-red-100 text-red-700",
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
      
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Difficulty badge */}
        <span className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full ${difficultyColor[recipe.difficulty] || "bg-gray-100 text-gray-600"}`}>
          {recipe.difficulty}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Cuisine tag */}
        <span className="text-xs font-bold tracking-widest text-emerald-500 uppercase">
          {recipe.cuisine}
        </span>

        {/* Name */}
        <h2 className="mt-1 text-base font-bold text-gray-800 leading-snug line-clamp-2 group-hover:text-emerald-600 transition-colors duration-200">
          {recipe.name}
        </h2>

        {/* Divider */}
        <div className="my-3 border-t border-gray-100" />

        {/* Stats row */}
        <div className="flex items-center justify-between text-xs text-gray-500">

          {/* Cook time */}
          <div className="flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
            </svg>
            <span>{recipe.cookTimeMinutes} mins</span>
          </div>

          {/* Calories */}
          <div className="flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343M12 3v1m0 16v1m9-9h-1M4 12H3" />
            </svg>
            <span>{recipe.caloriesPerServing} kcal</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span>{recipe.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
import RecipeCard from "./RecipeCard";

function RecipeGrid({ recipes }) {
  return (
    <section className="bg-gray-50 px-4 py-10 sm:px-6 lg:px-10">
      {/* Section header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Latest Recipes</h2>
        <p className="mt-1 text-sm text-gray-500">{recipes.length} recipes found</p>
      </div>

      {/* Responsive grid: 1 col mobile → 3 col md → 4 col lg */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {recipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </section>
  );
}

export default RecipeGrid;
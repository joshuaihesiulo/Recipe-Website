import LandingPage from "./pages/LandingPage"
import RecipeGrid from "./components/RecipeGrid"
import Pagination from "./components/Pagination"
import { useState, useEffect } from "react"



const LIMIT = 12;

function App() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const totalPages = Math.ceil(total / LIMIT);

  useEffect(() => {
    fetchRecipes();
  }, [page]);

  async function fetchRecipes() {
    setLoading(true);
    setError(null);
    try {
      const skip = (page - 1) * LIMIT;
      const res = await fetch(`https://dummyjson.com/recipes?limit=${LIMIT}&skip=${skip}`);
      if (!res.ok) throw new Error('Failed to fetch recipes');
      const data = await res.json();
      setRecipes(data.recipes);
      setTotal(data.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <LandingPage />
      <RecipeGrid recipes={recipes} />
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  )
}

export default App

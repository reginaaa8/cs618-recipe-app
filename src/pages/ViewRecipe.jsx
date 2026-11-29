import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import { useQuery } from '@tanstack/react-query'
import { Header } from '../components/Header.jsx'
import { Recipe } from '../components/Recipe.jsx'
import { getRecipeById } from '../api/recipes.js'
import { Helmet } from 'react-helmet-async'

export function ViewRecipe({ recipeId }) {
  const recipeQuery = useQuery({
    queryKey: ['recipe', recipeId],
    queryFn: () => getRecipeById(recipeId),
  })
  const recipe = recipeQuery.data
  function truncate(str, max = 160) {
    if (!str) return str
    if (str.length > max) {
      return str.slice(0, max - 3) + '...'
    } else {
      return str
    }
  }

  return (
    <div className='min-h-screen bg-[#FAF8F3]'>
      {recipe && (
        <Helmet>
          <title>{recipe.title} | RecipeShare</title>
          <meta name='description' content={truncate(recipe.contents)} />
        </Helmet>
      )}

      <Header />
      <main className='max-w-6xl mx-auto px-4 pt-6 space-y-6'>
        <br />
        <div className='text-center'>
          <Link to='/' className='text-[#35483D] font-medium hover:underline'>
            ← Back to main page
          </Link>
        </div>
        <br />
        {recipe ? (
          <Recipe {...recipe} fullRecipe />
        ) : (
          <p className='text-center text-gray-500 py-6'>
            Recipe with id {recipeId} not found.
          </p>
        )}
      </main>
    </div>
  )
}
ViewRecipe.propTypes = {
  recipeId: PropTypes.string.isRequired,
}

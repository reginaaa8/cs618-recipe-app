import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import { useQuery } from '@tanstack/react-query'
import { Header } from '../components/Header.jsx'
import { Recipe } from '../components/Recipe.jsx'
import { getRecipeById } from '../api/recipes.js'
import { getUserInfo } from '../api/users.js'
import { Helmet } from 'react-helmet-async'

export function ViewRecipe({ recipeId }) {
  const recipeQuery = useQuery({
    queryKey: ['recipe', recipeId],
    queryFn: () => getRecipeById(recipeId),
  })
  const recipe = recipeQuery.data
  const userInfoQuery = useQuery({
    queryKey: ['users', recipe?.author],
    queryFn: () => getUserInfo(recipe?.author),
    enabled: Boolean(recipe?.author),
  })
  const userInfo = userInfoQuery.data ?? {}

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
          <meta property='og:type' content='article' />
          <meta property='og:title' content={recipe.title} />
          <meta
            property='og:article:published_time'
            content={recipe.createdAt}
          />
          <meta
            property='og:article:modified_time'
            content={recipe.updatedAt}
          />
          <meta property='og:article:author' content={userInfo.username} />
          {(recipe.tags ?? []).map((tag) => (
            <meta key={tag} property='og:article:tag' content={tag} />
          ))}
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
          <>
            <Recipe {...recipe} fullRecipe />
          </>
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

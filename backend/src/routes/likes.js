import { trackLike } from '../services/likes.js'
import { getRecipeById } from '../services/recipes.js'
import { requireAuth } from '../middleware/jwt.js'

export function likeRoutes(app) {
  app.post('/api/v1/likes', requireAuth, async (req, res) => {
    try {
      const { recipeId, session, action } = req.body
      const userId = req.auth.sub

      const recipe = await getRecipeById(recipeId)

      if (recipe === null) return res.status(400).end()

      const like = await trackLike({ recipeId, userId, session, action })

      return res.json({ session: like.session })
    } catch (err) {
      console.error('error tracking like', err)
      return res.status(500).end()
    }
  })
}

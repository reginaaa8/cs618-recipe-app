import { trackLike, getTotalLikes, getLikeStatus } from '../services/likes.js'
import { getRecipeById } from '../services/recipes.js'
import { requireAuth } from '../middleware/jwt.js'

export function likeRoutes(app) {
  app.post('/api/v1/likes', requireAuth, async (req, res) => {
    try {
      const { recipeId, session, action } = req.body
      const userId = req.auth.sub

      const recipe = await getRecipeById(recipeId)

      if (recipe === null) return res.status(400).end()
      if (action !== 'like' && action !== 'unlike') {
        return res.status(400).end()
      }

      const { liked } = await getLikeStatus(recipeId, userId)

      if ((liked && action === 'like') || (!liked && action === 'unlike')) {
        return res.status(400).end()
      }

      const like = await trackLike({ recipeId, userId, session, action })

      return res.json({ session: like.session })
    } catch (err) {
      console.error('error tracking like', err)
      return res.status(500).end()
    }
  })

  app.get('/api/v1/likes/totalLikes/:recipeId', async (req, res) => {
    try {
      const { recipeId } = req.params
      const recipe = await getRecipeById(recipeId)

      if (recipe === null) return res.status(400).end()

      const stats = await getTotalLikes(recipe._id)
      return res.json(stats)
    } catch (err) {
      console.error('error getting total likes', err)
      return res.status(500).end()
    }
  })

  app.get('/api/v1/likes/status/:recipeId', requireAuth, async (req, res) => {
    try {
      const { recipeId } = req.params
      const userId = req.auth.sub
      const recipe = await getRecipeById(recipeId)

      if (recipe === null) return res.status(400).end()

      const status = await getLikeStatus(recipe._id, userId)
      return res.json(status)
    } catch (err) {
      console.error('error getting like status', err)
      return res.status(500).end()
    }
  })
}

import { v4 as uuidv4 } from 'uuid'
import { Like } from '../db/models/like.js'

export async function trackLike({
  recipeId,
  userId,
  action,
  session = uuidv4(),
  date = Date.now(),
}) {
  const like = new Like({
    recipe: recipeId,
    user: userId,
    action,
    session,
    date,
  })
  return await like.save()
}

export async function getTotalLikes(recipeId) {
  const likes = await Like.countDocuments({
    recipe: recipeId,
    action: 'like',
  })

  const unlikes = await Like.countDocuments({
    recipe: recipeId,
    action: 'unlike',
  })

  return {
    likes: likes - unlikes,
  }
}

export async function getLikeStatus(recipeId, userId) {
  const like = await Like.findOne({
    recipe: recipeId,
    user: userId,
  }).sort({ date: -1, _id: -1 })

  return {
    liked: like?.action === 'like',
  }
}

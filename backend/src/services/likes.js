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

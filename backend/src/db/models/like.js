import mongoose, { Schema } from 'mongoose'
const likesSchema = new Schema(
  {
    recipe: { type: Schema.Types.ObjectId, ref: 'recipe', required: true },
    user: { type: Schema.Types.ObjectId, ref: 'user', required: true },
    session: { type: String, required: true },
    action: { type: String, required: true },
    date: { type: Date, required: true },
  },
  { timestamps: true },
)

export const Like = mongoose.model('likes', likesSchema)

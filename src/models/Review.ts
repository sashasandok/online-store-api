import { model, Schema, Types } from 'mongoose'

const reviewSchema = new Schema(
  {
    user: { type: Types.ObjectId, ref: 'User', required: true, index: true },
    product: {
      type: Types.ObjectId,
      ref: 'Product',
      required: true,
      index: true,
    },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, default: '' },
  },
  { timestamps: true }
)

reviewSchema.index({ user: 1, product: 1 }, { unique: true })

export const Review = model('Review', reviewSchema)

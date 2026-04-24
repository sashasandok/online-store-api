import { model, Schema, Types } from 'mongoose'

const categorySchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    parent: { type: Types.ObjectId, ref: 'Category', default: undefined },
  },
  { timestamps: true }
)

export const Category = model('Category', categorySchema)

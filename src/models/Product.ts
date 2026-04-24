import { model, Schema, Types } from 'mongoose'

const productSchema = new Schema(
  {
    title: { type: String, required: true, text: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0 },
    images: [{ type: String }],
    category: {
      type: Types.ObjectId,
      ref: 'Category',
      required: true,
      index: true,
    },
  },
  { timestamps: true }
)

export const Product = model('Product', productSchema)

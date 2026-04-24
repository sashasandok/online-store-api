import { z } from 'zod'

export const createProductSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  price: z.number().nonnegative(),
  stock: z.number().int().nonnegative().default(0),
  images: z.array(z.string().url()).default([]),
  category: z.string(),
})

export type CreateProductDTO = z.infer<typeof createProductSchema>

export const updateProductSchema = createProductSchema.partial()

export type UpdateProductDTO = z.infer<typeof updateProductSchema>

export const queryProductsSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  sort: z.string().optional(),
  page: z.coerce.number().int().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
})

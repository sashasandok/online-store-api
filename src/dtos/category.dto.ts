import { z } from 'zod'

export const createCategorySchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  parent: z.string().optional(),
})

export type CreateCategoryDTO = z.infer<typeof createCategorySchema>

export const updateCategorySchema = createCategorySchema.partial()

export type UpdateCategoryDTO = z.infer<typeof updateCategorySchema>

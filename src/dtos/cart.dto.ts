import { z } from 'zod'

export const addItemSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().min(1).default(1),
})

export type AddItemDTO = z.infer<typeof addItemSchema>

export const updateItemSchema = z.object({ quantity: z.number().int().min(0) })

export type UpdateItemDTO = z.infer<typeof updateItemSchema>

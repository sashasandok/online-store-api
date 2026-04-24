import { z } from 'zod'

export const addressSchema = z.object({
  fullName: z.string(),
  line1: z.string(),
  line2: z.string().optional(),
  city: z.string(),
  region: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string(),
})

export const createOrderSchema = z.object({ shippingAddress: addressSchema })

export type CreateOrderDTO = z.infer<typeof createOrderSchema>

export const updateOrderStatusSchema = z.object({
  status: z.enum(['pending', 'paid', 'shipped', 'completed', 'cancelled']),
})

export type UpdateOrderStatusDTO = z.infer<typeof updateOrderStatusSchema>

import { z } from 'zod'

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.email('Invalid email address'),
  password: z.string().min(5, 'Password must be at least 8 characters'),
})

export type RegisterDTO = z.infer<typeof registerSchema>

export const loginSchema = z.object({
  email: z.email('Invalid email address'),
  password: z.string().min(5, 'Password is required'),
})

export type LoginDTO = z.infer<typeof loginSchema>

export const refreshSchema = z.object({ refreshToken: z.string().optional() })

export type RefreshDTO = z.infer<typeof refreshSchema>

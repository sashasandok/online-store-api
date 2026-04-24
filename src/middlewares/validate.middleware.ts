import type { NextFunction, Request, Response } from 'express'
import type { ZodSchema } from 'zod'

export function validate(
  schema: ZodSchema,
  from: 'body' | 'query' | 'params' = 'body'
) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const data = req[from]
    const result = schema.safeParse(data)
    if (!result.success) {
      const msg = result.error.issues
        .map((i) => `${i.path.join('.')}: ${i.message}`)
        .join(', ')
      return next(new Error(`Validation error: ${msg}`))
    }
    Object.assign(req[from], result.data)
    next()
  }
}

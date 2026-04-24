import type { NextFunction, Request, Response } from 'express'
import { verifyAccessToken } from '../utils/jwt'
import '../types/express-augmentation'

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const auth_header = req.headers.authorization
  const token = auth_header?.startsWith('Bearer ')
    ? auth_header.slice(7)
    : undefined
  if (!token) {
    console.log('No token provided')
    const error = new Error('Unauthorized') as Error & { statusCode: number }
    error.statusCode = 401
    return next(error)
  }
  try {
    const payload = verifyAccessToken(token)
    req.user = {
      _id: payload.sub as any,
      role: payload.role as 'admin' | 'customer',
      name: '',
      email: '',
      password: '',
    }
    next()
  } catch (err) {
    console.log('Token verification failed:', (err as Error).message)
    const error = new Error('Unauthorized') as Error & { statusCode: number }
    error.statusCode = 401
    next(error)
  }
}

export function requireRole(role: 'admin' | 'customer') {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (req.user?.role !== role) return next(new Error('Forbidden'))
    next()
  }
}

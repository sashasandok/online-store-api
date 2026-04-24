import jwt from 'jsonwebtoken'
import type { SignOptions } from 'jsonwebtoken'
import { env } from '../config/env'
import type { IUser } from '../types'

export function signAccessToken(user: { _id: any; role: IUser['role'] }) {
  const options: SignOptions = {
    subject: String(user._id),
    expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'],
  }
  return jwt.sign({ role: user.role }, env.JWT_SECRET as jwt.Secret, options)
}

export function signRefreshToken(user: { _id: any; role: IUser['role'] }) {
  const options: SignOptions = {
    subject: String(user._id),
    expiresIn: env.JWT_REFRESH_EXPIRES_IN as jwt.SignOptions['expiresIn'],
  }
  return jwt.sign({}, env.JWT_REFRESH_SECRET as jwt.Secret, options)
}

export function verifyAccessToken(token: string) {
  return jwt.verify(token, env.JWT_SECRET as jwt.Secret) as jwt.JwtPayload
}

export function verifyRefreshToken(token: string) {
  return jwt.verify(
    token,
    env.JWT_REFRESH_SECRET as jwt.Secret,
  ) as jwt.JwtPayload
}

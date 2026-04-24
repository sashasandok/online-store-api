import type { LoginDTO, RegisterDTO } from '../dtos'
import { User } from '../models'
import type { IUserPlain, SanitizedUser } from '../types'
import {
  hashPassword,
  signAccessToken,
  signRefreshToken,
  verifyPassword,
  verifyRefreshToken,
} from '../utils'

export async function register(dto: RegisterDTO) {
  const exists = await User.findOne({ email: dto.email })
  if (exists) throw new Error('Email already in use')

  const user = await User.create({
    name: dto.name,
    email: dto.email,
    password: await hashPassword(dto.password),
    role: 'customer',
  })

  const accessToken = signAccessToken(user)
  const refreshToken = signRefreshToken(user)

  return { user: sanitize(user), accessToken, refreshToken }
}

export async function login(dto: LoginDTO) {
  const user = await User.findOne({ email: dto.email }).select('+password')
  if (!user) throw new Error('Invalid credentials')

  const ok = await verifyPassword(dto.password, user.password!)

  if (!ok) throw new Error('Invalid credentials')

  const accessToken = signAccessToken(user)
  const refreshToken = signRefreshToken(user)

  return { user: sanitize(user), accessToken, refreshToken }
}

export async function refresh(token?: string) {
  if (!token) throw new Error('Missing refresh token')
  const payload = verifyRefreshToken(token)

  const user = await User.findById(payload.sub)

  if (!user) throw new Error('User not found')

  return signAccessToken(user)
}

export async function me(userId: string) {
  const user = await User.findById(userId)
  if (!user) throw new Error('User not found')

  return sanitize(user)
}

function sanitize(u: { toObject(): IUserPlain }): SanitizedUser {
  const obj = u.toObject()
  delete obj.password
  return obj
}

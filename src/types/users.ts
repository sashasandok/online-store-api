import type { ObjectId } from 'mongoose'

export interface IUser {
  _id: ObjectId
  role: 'admin' | 'customer'
  name: string
  email: string
  password: string
}

export interface IUserPlain {
  _id?: ObjectId
  id?: string
  name: string
  email: string
  role: string
  password?: string
  [key: string]: unknown
}

export type SanitizedUser = Omit<IUserPlain, 'password'>

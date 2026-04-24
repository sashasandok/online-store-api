import type { Request, Response, NextFunction } from 'express'
import * as svc from '../services'
import '../types/express-augmentation'
import {
  clearRefreshCookie,
  readRefreshCookie,
  resolveAuthClient,
  setRefreshCookie,
} from '../utils/authCookies'

export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const result = await svc.register(req.body)
    res.status(201).json(result)
  } catch (error) {
    next(error)
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const client = resolveAuthClient(req)
    const { accessToken, refreshToken, user } = await svc.login(req.body)

    setRefreshCookie(res, client, refreshToken)
    res.json({ token: accessToken, user })
  } catch (error) {
    next(error)
  }
}

export async function refresh(req: Request, res: Response, next: NextFunction) {
  try {
    const client = resolveAuthClient(req)
    const token = req.body.refreshToken ?? readRefreshCookie(req, client)
    const accessToken = await svc.refresh(token)

    res.json({ token: accessToken })
  } catch (error) {
    next(error)
  }
}

export async function logout(req: Request, res: Response, next: NextFunction) {
  try {
    const client = resolveAuthClient(req)
    clearRefreshCookie(res, client)
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}

export async function me(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await svc.me(req.user!._id as unknown as string)
    res.json(user)
  } catch (error) {
    next(error)
  }
}

import type { Request, Response, NextFunction } from 'express'
import * as svc from '../../services'

export async function listUsers(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const filters = {
      role: req.query.role as 'admin' | 'customer' | undefined,
      search: req.query.search as string | undefined,
      sort: req.query.sort as
        | 'createdAt:asc'
        | 'createdAt:desc'
        | 'name:asc'
        | 'name:desc'
        | undefined,
      page: req.query.page as string | undefined,
      limit: req.query.limit as string | undefined,
    }
    const result = await svc.listUsers(filters)
    res.json(result)
  } catch (error) {
    next(error)
  }
}

export async function getUser(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await svc.getUser(req.params.id as string)
    res.json(user)
  } catch (error) {
    next(error)
  }
}

export async function updateUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const user = await svc.updateUser(req.params.id as string, req.body)
    res.json(user)
  } catch (error) {
    next(error)
  }
}

export async function deleteUser(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    await svc.deleteUser(req.params.id as string)
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}

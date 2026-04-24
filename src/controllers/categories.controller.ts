import type { Request, Response, NextFunction } from 'express'
import * as svc from '../services/categories.service'

export async function listCategories(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const filters = {
      search: req.query.search as string | undefined,
      parentId: req.query.parentId as string | undefined,
      sort: req.query.sort as
        | 'name:asc'
        | 'name:desc'
        | 'createdAt:asc'
        | 'createdAt:desc'
        | undefined,
      page: req.query.page as string | undefined,
      limit: req.query.limit as string | undefined,
    }
    res.json(await svc.listCategories(filters))
  } catch (error) {
    next(error)
  }
}

export async function getCategory(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    res.json(await svc.getCategory(req.params.id as string))
  } catch (error) {
    next(error)
  }
}

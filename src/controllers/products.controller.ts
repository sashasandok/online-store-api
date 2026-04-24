import type { NextFunction, Request, Response } from 'express'
import * as svc from '../services/products.service'

export async function listProducts(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const filters = {
      search: req.query.search as string | undefined,
      category: req.query.category as string | undefined,
      minPrice: req.query.minPrice as string | undefined,
      maxPrice: req.query.maxPrice as string | undefined,
      inStock: req.query.inStock !== 'false', // за замовчуванням показувати тільки в наявності
      includeOutOfStock: false, // публіка не бачить неактивні товари
      sort: req.query.sort as
        | 'createdAt:asc'
        | 'createdAt:desc'
        | 'price:asc'
        | 'price:desc'
        | 'title:asc'
        | 'title:desc'
        | undefined,
      page: req.query.page as string | undefined,
      limit: req.query.limit as string | undefined,
    }
    const data = await svc.listProducts(filters)
    res.json(data)
  } catch (error) {
    next(error)
  }
}

export async function getProduct(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const data = await svc.getProduct(req.params.id as string)
    res.json(data)
  } catch (error) {
    next(error)
  }
}

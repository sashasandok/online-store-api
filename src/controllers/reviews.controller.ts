import type { Request, Response, NextFunction } from 'express'
import * as svc from '../services/reviews.service'
import '../types/express-augmentation'

export async function listAllReviews(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const filters = {
      productId: req.query.productId as string | undefined,
      rating: req.query.rating ? Number(req.query.rating) : undefined,
      sort: req.query.sort as
        | 'createdAt:asc'
        | 'createdAt:desc'
        | 'rating:asc'
        | 'rating:desc'
        | undefined,
      page: req.query.page as string | undefined,
      limit: req.query.limit as string | undefined,
    }
    const result = await svc.listAllReviews(filters)
    res.json(result)
  } catch (error) {
    next(error)
  }
}

export async function listProductReviews(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    res.json(await svc.listProductReviews(req.params.productId as string))
  } catch (error) {
    next(error)
  }
}

export async function createReview(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    res
      .status(201)
      .json(
        await svc.createReview(
          req.user!._id as unknown as string,
          req.params.productId as string,
          req.body,
        ),
      )
  } catch (error) {
    next(error)
  }
}

export async function deleteMyReview(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    await svc.deleteMyReview(
      req.user!._id as unknown as string,
      req.params.id as string,
    )
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}

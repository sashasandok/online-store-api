import type { Request, Response, NextFunction } from 'express'
import * as svc from '../../services/reviews.service'

export async function listReviews(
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

export async function deleteReview(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    // Адмін може видалити будь-який відгук
    await svc.deleteReviewByAdmin(req.params.id as string)
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}

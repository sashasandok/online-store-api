import type { Request, Response, NextFunction } from 'express'
import * as svc from '../../services/orders.service'

export async function listOrders(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const filters = {
      userId: req.query.userId as string | undefined,
      status: req.query.status as
        | 'pending'
        | 'paid'
        | 'shipped'
        | 'completed'
        | 'cancelled'
        | undefined,
      minTotal: req.query.minTotal as string | undefined,
      maxTotal: req.query.maxTotal as string | undefined,
      sort: req.query.sort as
        | 'createdAt:asc'
        | 'createdAt:desc'
        | 'total:asc'
        | 'total:desc'
        | undefined,
      page: req.query.page as string | undefined,
      limit: req.query.limit as string | undefined,
    }
    res.json(await svc.listOrders(filters))
  } catch (error) {
    next(error)
  }
}

export async function getOrder(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    // Адмін може бачити будь-яке замовлення
    const order = await svc.getOrder(
      req.params.id as string,
      req.user!._id as unknown as string,
    )
    res.json(order)
  } catch (error) {
    next(error)
  }
}

export async function updateOrderStatus(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    res.json(
      await svc.updateOrderStatus(req.params.id as string, req.body.status),
    )
  } catch (error) {
    next(error)
  }
}

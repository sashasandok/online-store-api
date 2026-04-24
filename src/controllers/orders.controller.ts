import type { Request, Response, NextFunction } from 'express'
import * as svc from '../services/orders.service'
import '../types/express-augmentation'

export async function listMyOrders(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const filters = {
      userId: req.user!._id as unknown as string,
      status: req.query.status as
        | 'pending'
        | 'paid'
        | 'shipped'
        | 'completed'
        | 'cancelled'
        | undefined,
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

export async function listAllOrders(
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
    res.json(
      await svc.getOrder(
        req.params.id as string,
        req.user!._id as unknown as string,
      ),
    )
  } catch (error) {
    next(error)
  }
}

export async function createOrder(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const order = await svc.createOrder(
      req.user!._id as unknown as string,
      req.body,
    )
    res.status(201).json(order)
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

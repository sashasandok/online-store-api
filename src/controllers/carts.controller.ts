import type { Request, Response, NextFunction } from 'express'
import * as svc from '../services/carts.service'
import '../types/express-augmentation'

export async function getMyCart(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const cart = await svc.getCartByUser(req.user!._id as unknown as string)
    res.json(cart)
  } catch (error) {
    next(error)
  }
}

export async function addItem(req: Request, res: Response, next: NextFunction) {
  try {
    const cart = await svc.addItem(req.user!._id as unknown as string, req.body)
    res.status(201).json(cart)
  } catch (error) {
    next(error)
  }
}

export async function updateItem(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const cart = await svc.updateItem(
      req.user!._id as unknown as string,
      req.params.productId as string,
      req.body.quantity
    )
    res.json(cart)
  } catch (error) {
    next(error)
  }
}

export async function removeItem(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const cart = await svc.removeItem(
      req.user!._id as unknown as string,
      req.params.productId as string
    )
    res.json(cart)
  } catch (error) {
    next(error)
  }
}

export async function clearCart(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    await svc.clearCart(req.user!._id as unknown as string)
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}

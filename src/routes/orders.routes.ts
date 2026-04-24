import { Router } from 'express'

import {
  createOrder,
  getOrder,
  listAllOrders,
  listMyOrders,
  updateOrderStatus,
} from '../controllers'
import { createOrderSchema, updateOrderStatusSchema } from '../dtos'
import { requireAuth, requireRole, validate } from '../middlewares'

const router = Router()

router.use(requireAuth)
router.get('/me', listMyOrders)
router.get('/:id', getOrder)
router.post('/', validate(createOrderSchema), createOrder)
router.get('/', requireRole('admin'), listAllOrders)
router.patch(
  '/:id/status',
  requireRole('admin'),
  validate(updateOrderStatusSchema),
  updateOrderStatus
)

export default router

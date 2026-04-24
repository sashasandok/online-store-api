import { Router } from 'express'
import {
  getOrder,
  listOrders,
  updateOrderStatus,
} from '../../controllers/admin/orders.controller'
import { updateOrderStatusSchema } from '../../dtos'
import { requireAuth, requireRole, validate } from '../../middlewares'

const router = Router()

// Всі роути потребують авторизації та ролі адміна
router.use(requireAuth, requireRole('admin'))

router.get('/', listOrders)
router.get('/:id', getOrder)
router.patch(
  '/:id/status',
  validate(updateOrderStatusSchema),
  updateOrderStatus,
)

export default router

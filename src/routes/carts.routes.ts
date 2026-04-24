import { Router } from 'express'

import {
  addItem,
  clearCart,
  getMyCart,
  removeItem,
  updateItem,
} from '../controllers'
import { addItemSchema, updateItemSchema } from '../dtos'
import { requireAuth, validate } from '../middlewares'

const router = Router()

router.use(requireAuth)
router.get('/me', getMyCart)
router.post('/items', validate(addItemSchema), addItem)
router.patch('/items/:productId', validate(updateItemSchema), updateItem)
router.delete('/items/:productId', removeItem)
router.delete('/clear', clearCart)

export default router

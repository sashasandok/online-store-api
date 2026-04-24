import { Router } from 'express'
import {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct,
} from '../../controllers/admin/products.controller'
import { createProductSchema, updateProductSchema } from '../../dtos'
import { requireAuth, requireRole, validate } from '../../middlewares'

const router = Router()

// Всі роути потребують авторизації та ролі адміна
router.use(requireAuth, requireRole('admin'))

router.get('/', listProducts) // всі товари (включно з неактивними)
router.get('/:id', getProduct)
router.post('/', validate(createProductSchema), createProduct)
router.patch('/:id', validate(updateProductSchema), updateProduct)
router.delete('/:id', deleteProduct)

export default router

import { Router } from 'express'
import {
  createCategory,
  deleteCategory,
  getCategory,
  listCategories,
  updateCategory,
} from '../../controllers/admin/categories.controller'
import { createCategorySchema, updateCategorySchema } from '../../dtos'
import { requireAuth, requireRole, validate } from '../../middlewares'

const router = Router()

// Всі роути потребують авторизації та ролі адміна
router.use(requireAuth, requireRole('admin'))

router.get('/', listCategories)
router.get('/:id', getCategory)
router.post('/', validate(createCategorySchema), createCategory)
router.patch('/:id', validate(updateCategorySchema), updateCategory)
router.delete('/:id', deleteCategory)

export default router

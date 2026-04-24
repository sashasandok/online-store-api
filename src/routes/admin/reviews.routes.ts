import { Router } from 'express'
import {
  deleteReview,
  listReviews,
} from '../../controllers/admin/reviews.controller'
import { requireAuth, requireRole } from '../../middlewares'

const router = Router()

// Всі роути потребують авторизації та ролі адміна
router.use(requireAuth, requireRole('admin'))

router.get('/', listReviews)
router.delete('/:id', deleteReview)

export default router

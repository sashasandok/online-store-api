import { Router } from 'express'

import {
  createReview,
  deleteMyReview,
  listAllReviews,
  listProductReviews,
} from '../controllers'
import { createReviewSchema } from '../dtos'
import { requireAuth, validate } from '../middlewares'

const router = Router()

router.get('/', listAllReviews)
router.get('/product/:productId', listProductReviews)
router.post(
  '/product/:productId',
  requireAuth,
  validate(createReviewSchema),
  createReview,
)
router.delete('/:id', requireAuth, deleteMyReview)

export default router

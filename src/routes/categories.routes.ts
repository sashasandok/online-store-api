import { Router } from 'express'

import { getCategory, listCategories } from '../controllers'

const router = Router()

// Публічні роути (тільки читання)
router.get('/', listCategories)
router.get('/:id', getCategory)

export default router

import { Router } from 'express'

import { getProduct, listProducts } from '../controllers'

const router = Router()

// Публічні роути (тільки читання, тільки товари в наявності)
router.get('/', listProducts)
router.get('/:id', getProduct)

export default router

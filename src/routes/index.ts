import { Router } from 'express'

import authRoutes from './auth.routes'
import cartsRoutes from './carts.routes'
import categoriesRoutes from './categories.routes'
import ordersRoutes from './orders.routes'
import productsRoutes from './products.routes'
import reviewsRoutes from './reviews.routes'
import usersRoutes from './users.routes'

// Адмін роути
import adminProductsRoutes from './admin/products.routes'
import adminUsersRoutes from './admin/users.routes'
import adminOrdersRoutes from './admin/orders.routes'
import adminCategoriesRoutes from './admin/categories.routes'
import adminReviewsRoutes from './admin/reviews.routes'

const router = Router()

router.get('/health', async (_req, res) => {
  res.json({ status: 'ok' })
})

// Публічні/користувацькі роути (сайт)
router.use('/auth', authRoutes)
router.use('/users', usersRoutes)
router.use('/products', productsRoutes) // читання, пошук (тільки товари в наявності)
router.use('/categories', categoriesRoutes) // читання
router.use('/reviews', reviewsRoutes) // читання + створення (auth)
router.use('/carts', cartsRoutes) // кошик (auth)
router.use('/orders', ordersRoutes) // замовлення (auth)

// Адмін панель (всі під /admin, всі з requireRole('admin'))
router.use('/admin/products', adminProductsRoutes)
router.use('/admin/users', adminUsersRoutes)
router.use('/admin/orders', adminOrdersRoutes)
router.use('/admin/categories', adminCategoriesRoutes)
router.use('/admin/reviews', adminReviewsRoutes)

export default router

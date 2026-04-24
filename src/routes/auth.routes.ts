import { Router } from 'express'

import { login, logout, me, refresh, register } from '../controllers'
import { loginSchema, refreshSchema, registerSchema } from '../dtos'
import { requireAuth, validate } from '../middlewares'

const router = Router()

router.post('/register', validate(registerSchema), register)
router.post('/login', validate(loginSchema), login)
router.post('/refresh', validate(refreshSchema), refresh)
router.post('/logout', logout)
router.get('/me', requireAuth, me)

export default router

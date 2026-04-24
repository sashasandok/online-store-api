import { Router } from 'express'
import {
  deleteUser,
  getUser,
  listUsers,
  updateUser,
} from '../../controllers/admin/users.controller'
import { updateUserSchema } from '../../dtos'
import { requireAuth, requireRole, validate } from '../../middlewares'

const router = Router()

// Всі роути потребують авторизації та ролі адміна
router.use(requireAuth, requireRole('admin'))

router.get('/', listUsers)
router.get('/:id', getUser)
router.patch('/:id', validate(updateUserSchema), updateUser)
router.delete('/:id', deleteUser)

export default router

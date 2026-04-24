import type { UpdateUserDTO } from '../dtos'
import { User } from '../models'
import { paginate } from '../utils'

interface ListUsersFilters {
  role?: 'admin' | 'customer'
  search?: string // пошук за ім'ям або email
  sort?: 'createdAt:asc' | 'createdAt:desc' | 'name:asc' | 'name:desc'
  page?: number | string
  limit?: number | string
}

export async function listUsers(filters: ListUsersFilters = {}) {
  const query: Record<string, unknown> = {}

  // Фільтр за роллю
  if (filters.role) {
    query.role = filters.role
  }

  // Пошук за ім'ям або email
  if (filters.search) {
    query.$or = [
      { name: { $regex: filters.search, $options: 'i' } },
      { email: { $regex: filters.search, $options: 'i' } },
    ]
  }

  // Сортування
  let sortOption: Record<string, 1 | -1> = { createdAt: -1 }
  if (filters.sort) {
    const [field, order] = filters.sort.split(':')
    sortOption = { [field as string]: order === 'asc' ? 1 : -1 }
  }

  const usersQuery = User.find(query).sort(sortOption)

  return paginate(usersQuery, {
    page: filters.page,
    limit: filters.limit,
  })
}

export async function getUser(id: string) {
  const user = await User.findById(id)
  if (!user) throw new Error('User not found')
  return user
}

export async function updateUser(id: string, dto: UpdateUserDTO) {
  const user = await User.findByIdAndUpdate(id, dto, { new: true })
  if (!user) throw new Error('User not found')
  return user
}

export async function deleteUser(id: string) {
  await User.findByIdAndDelete(id)
}

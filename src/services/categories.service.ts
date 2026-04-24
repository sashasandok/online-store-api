import type { CreateCategoryDTO, UpdateCategoryDTO } from '../dtos'
import { Category } from '../models'
import { paginate } from '../utils'

interface ListCategoriesFilters {
  search?: string // пошук за назвою
  parentId?: string // фільтр за батьківською категорією
  sort?: 'name:asc' | 'name:desc' | 'createdAt:asc' | 'createdAt:desc'
  page?: number | string
  limit?: number | string
}

export async function listCategories(filters: ListCategoriesFilters = {}) {
  const query: Record<string, unknown> = {}

  // Пошук за назвою
  if (filters.search) {
    query.name = { $regex: filters.search, $options: 'i' }
  }

  // Фільтр за батьківською категорією
  if (filters.parentId !== undefined) {
    query.parent = filters.parentId || null // null для кореневих категорій
  }

  // Сортування
  let sortOption: Record<string, 1 | -1> = { name: 1 } // за замовчуванням: за назвою А-Я
  if (filters.sort) {
    const [field, order] = filters.sort.split(':')
    sortOption = { [field as string]: order === 'asc' ? 1 : -1 }
  }

  const categoriesQuery = Category.find(query)
    .populate('parent', 'name')
    .sort(sortOption)

  return paginate(categoriesQuery, {
    page: filters.page,
    limit: filters.limit,
  })
}

export async function getCategory(id: string) {
  const c = await Category.findById(id)
  if (!c) throw new Error('Category not found')
  return c
}

export async function createCategory(dto: CreateCategoryDTO) {
  return Category.create(dto)
}

export async function updateCategory(id: string, dto: UpdateCategoryDTO) {
  const c = await Category.findByIdAndUpdate(id, dto, { new: true })
  if (!c) throw new Error('Category not found')
  return c
}

export async function deleteCategory(id: string) {
  await Category.findByIdAndDelete(id)
}

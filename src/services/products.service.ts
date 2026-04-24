import type { CreateProductDTO, UpdateProductDTO } from '../dtos'
import { Product } from '../models'
import { paginate } from '../utils'

interface ListProductsFilters {
  search?: string // пошук за назвою або описом
  category?: string
  minPrice?: number | string
  maxPrice?: number | string
  inStock?: boolean // тільки товари в наявності
  includeOutOfStock?: boolean // для адміна - показувати всі товари
  sort?:
    | 'createdAt:asc'
    | 'createdAt:desc'
    | 'price:asc'
    | 'price:desc'
    | 'title:asc'
    | 'title:desc'
  page?: number | string
  limit?: number | string
}

export async function listProducts(filters: ListProductsFilters = {}) {
  const query: Record<string, unknown> = {}

  // Пошук за назвою або описом
  if (filters.search) {
    query.$or = [
      { title: { $regex: filters.search, $options: 'i' } },
      { description: { $regex: filters.search, $options: 'i' } },
    ]
  }

  // Фільтр за категорією
  if (filters.category) {
    query.category = filters.category
  }

  // Фільтр за ціною
  if (filters.minPrice !== undefined) {
    query.price = {
      ...((query.price as object) || {}),
      $gte: Number(filters.minPrice),
    }
  }
  if (filters.maxPrice !== undefined) {
    query.price = {
      ...((query.price as object) || {}),
      $lte: Number(filters.maxPrice),
    }
  }

  // Тільки товари в наявності (якщо не адмін)
  if (filters.inStock || !filters.includeOutOfStock) {
    query.stock = { $gt: 0 }
  }

  // Сортування
  let sortOption: Record<string, 1 | -1> = { createdAt: -1 }
  if (filters.sort) {
    const [field, order] = filters.sort.split(':')
    sortOption = { [field as string]: order === 'asc' ? 1 : -1 }
  }

  const productsQuery = Product.find(query)
    .populate('category', 'name')
    .sort(sortOption)

  return paginate(productsQuery, {
    page: filters.page,
    limit: filters.limit,
  })
}

export async function getProduct(id: string) {
  const product = await Product.findById(id).populate('category')
  if (!product) throw new Error('Product not found')
  return product
}

export async function createProduct(dto: CreateProductDTO) {
  return Product.create(dto)
}

export async function updateProduct(id: string, dto: UpdateProductDTO) {
  const product = await Product.findByIdAndUpdate(id, dto, { new: true })
  if (!product) throw new Error('Product not found')
  return product
}

export async function deleteProduct(id: string) {
  await Product.findByIdAndDelete(id)
}

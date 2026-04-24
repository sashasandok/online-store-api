import type { CreateReviewDTO } from '../dtos'
import { Product, Review } from '../models'
import { paginate } from '../utils'

interface ListReviewsFilters {
  productId?: string
  rating?: number
  sort?: 'createdAt:asc' | 'createdAt:desc' | 'rating:asc' | 'rating:desc'
  page?: number | string
  limit?: number | string
}

export async function listAllReviews(filters: ListReviewsFilters = {}) {
  const query: Record<string, unknown> = {}

  if (filters.productId) {
    query.product = filters.productId
  }

  if (filters.rating) {
    query.rating = filters.rating
  }

  let sortOption: Record<string, 1 | -1> = { createdAt: -1 }
  if (filters.sort) {
    const [field, order] = filters.sort.split(':')
    sortOption = { [field as string]: order === 'asc' ? 1 : -1 }
  }

  const reviewsQuery = Review.find(query)
    .populate('user', 'name email')
    .populate('product', 'title')
    .sort(sortOption)

  return paginate(reviewsQuery, {
    page: filters.page,
    limit: filters.limit,
  })
}

export async function listProductReviews(productId: string) {
  const reviews = await Review.find({ product: productId })
    .populate('user', 'name email')
    .sort({ createdAt: -1 })
  return reviews
}

export async function createReview(
  userId: string,
  productId: string,
  dto: CreateReviewDTO,
) {
  const product = await Product.findById(productId)
  if (!product) throw new Error('Product not found')
  const existing = await Review.findOne({ user: userId, product: productId })
  if (existing) throw new Error('You already reviewed this product')
  return Review.create({
    user: userId,
    product: productId,
    rating: dto.rating,
    comment: dto.comment,
  })
}

export async function deleteMyReview(userId: string, reviewId: string) {
  const review = await Review.findOneAndDelete({ _id: reviewId, user: userId })
  if (!review) throw new Error('Review not found')
}

export async function deleteReviewByAdmin(reviewId: string) {
  const review = await Review.findByIdAndDelete(reviewId)
  if (!review) throw new Error('Review not found')
}

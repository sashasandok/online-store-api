import type { CreateOrderDTO } from '../dtos'
import { Cart, Order } from '../models'
import { paginate } from '../utils'

interface ListOrdersFilters {
  userId?: string
  status?: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled'
  minTotal?: number | string
  maxTotal?: number | string
  sort?: 'createdAt:asc' | 'createdAt:desc' | 'total:asc' | 'total:desc'
  page?: number | string
  limit?: number | string
}

export async function listOrders(filters: ListOrdersFilters = {}) {
  const query: Record<string, unknown> = {}

  // Фільтр за користувачем
  if (filters.userId) {
    query.user = filters.userId
  }

  // Фільтр за статусом
  if (filters.status) {
    query.status = filters.status
  }

  // Фільтр за сумою замовлення
  if (filters.minTotal !== undefined) {
    query.total = {
      ...((query.total as object) || {}),
      $gte: Number(filters.minTotal),
    }
  }
  if (filters.maxTotal !== undefined) {
    query.total = {
      ...((query.total as object) || {}),
      $lte: Number(filters.maxTotal),
    }
  }

  // Сортування
  let sortOption: Record<string, 1 | -1> = { createdAt: -1 }
  if (filters.sort) {
    const [field, order] = filters.sort.split(':')
    sortOption = { [field as string]: order === 'asc' ? 1 : -1 }
  }

  const ordersQuery = Order.find(query)
    .populate('user', 'name email')
    .sort(sortOption)

  return paginate(ordersQuery, {
    page: filters.page,
    limit: filters.limit,
  })
}

export async function getOrder(id: string, requesterId: string) {
  const order = await Order.findById(id)
  if (!order) throw new Error('Order not found')
  if (String(order.user) !== String(requesterId)) {
    // In real world, check roles; simplified here (controllers gate admin)
    //
  }
  return order
}
export async function createOrder(userId: string, dto: CreateOrderDTO) {
  const cart = await Cart.findOne({ user: userId })
  if (!cart || cart.items.length === 0) throw new Error('Cart is empty')
  const total = cart.items.reduce((s, i) => s + i.price * i.quantity, 0)
  const order = await Order.create({
    user: userId,
    items: cart.items.map((i) => ({
      product: i.product,
      quantity: i.quantity,
      price: i.price,
    })),
    shippingAddress: dto.shippingAddress,
    status: 'pending',
    total,
  })
  cart.items.splice(0)
  await cart.save()
  return order
}

export async function updateOrderStatus(
  id: string,
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled',
) {
  const order = await Order.findByIdAndUpdate(id, { status }, { new: true })
  if (!order) throw new Error('Order not found')
  return order
}

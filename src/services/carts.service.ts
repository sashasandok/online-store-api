import type { AddItemDTO } from '../dtos'
import { Cart, Product } from '../models'

export async function getCartByUser(userId: string) {
  let cart = await Cart.findOne({ user: userId }).populate('items.product')
  if (!cart) cart = await Cart.create({ user: userId, items: [] })
  return cart
}

export async function addItem(userId: string, dto: AddItemDTO) {
  const product = await Product.findById(dto.productId)
  if (!product) throw new Error('Product not found')
  const cart = await getCartByUser(userId)
  const idx = cart.items.findIndex(
    (i) => String(i.product) === String(dto.productId)
  )
  if (idx === -1) {
    cart.items.push({
      product: dto.productId,
      quantity: dto.quantity,
      price: product.price,
    })
  } else {
    const existing = cart.items[idx]
    if (existing) {
      existing.quantity += dto.quantity
    } else {
      // defensive: if the index exists but the element is undefined, push as new
      cart.items.push({
        product: dto.productId,
        quantity: dto.quantity,
        price: product.price,
      })
    }
  }
  await cart.save()
  return getCartByUser(userId)
}

export async function updateItem(
  userId: string,
  productId: string,
  quantity: number
) {
  const cart = await getCartByUser(userId)
  const item = cart.items.find((i) => String(i.product) === String(productId))
  if (!item) throw new Error('Item not in cart')
  if (quantity <= 0) {
    // remove item(s) while preserving Mongoose DocumentArray type
    cart.items = cart.items.filter(
      (i) => String(i.product) !== String(productId)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ) as any
  } else {
    item.quantity = quantity
  }
  await cart.save()
  return getCartByUser(userId)
}
export async function removeItem(userId: string, productId: string) {
  const cart = await getCartByUser(userId)
  // remove while preserving DocumentArray methods
  cart.items = cart.items.filter(
    (i) => String(i.product) !== String(productId)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ) as any
  await cart.save()
  return getCartByUser(userId)
}
export async function clearCart(userId: string) {
  const cart = await getCartByUser(userId)
  // clear items in place to keep the DocumentArray instance and its methods
  cart.items.splice(0)
  await cart.save()
}

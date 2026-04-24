/* eslint-disable no-console */
import dotenv from 'dotenv'
import mongoose from 'mongoose'

import { Cart } from '../models/Cart'
import { Category } from '../models/Category'
import { Order } from '../models/Order'
import { Product } from '../models/Product'
import { Review } from '../models/Review'
import { User } from '../models/User'
import { hashPassword } from '../utils/password'

dotenv.config()

interface IUser {
  _id: mongoose.Types.ObjectId
  name: string
  email: string
  role: string
}

interface ICategory {
  _id: mongoose.Types.ObjectId
  name: string
  slug: string
}

interface IProduct {
  _id: mongoose.Types.ObjectId
  title: string
  price: number
  stock: number
}

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string)
    console.log('Connected to MongoDB')
  } catch (error) {
    console.error('MongoDB connection error:', error)
    process.exit(1)
  }
}

const clearDatabase = async () => {
  await Cart.deleteMany({})
  await Review.deleteMany({})
  await Order.deleteMany({})
  await Product.deleteMany({})
  await Category.deleteMany({})
  await User.deleteMany({})
  console.log('Database cleared')
}

const seedUsers = async (): Promise<IUser[]> => {
  const users = [
    {
      name: 'Admin User',
      email: 'admin@example.com',
      password: await hashPassword('admin123'),
      role: 'admin',
    },
    {
      name: 'John Doe',
      email: 'john@example.com',
      password: await hashPassword('password123'),
      role: 'customer',
    },
    {
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: await hashPassword('password123'),
      role: 'customer',
    },
    {
      name: 'Mike Johnson',
      email: 'mike@example.com',
      password: await hashPassword('password123'),
      role: 'customer',
    },
  ]

  const createdUsers = await User.insertMany(users)
  console.log(`Created ${createdUsers.length} users`)
  return createdUsers as IUser[]
}

const seedCategories = async (): Promise<ICategory[]> => {
  const categories = [
    {
      name: 'Electronics',
      slug: 'electronics',
    },
    {
      name: 'Clothing',
      slug: 'clothing',
    },
    {
      name: 'Books',
      slug: 'books',
    },
    {
      name: 'Home & Garden',
      slug: 'home-garden',
    },
  ]

  const createdCategories = await Category.insertMany(categories)

  // Create subcategories
  const subcategories = [
    {
      name: 'Smartphones',
      slug: 'smartphones',
      parent: createdCategories[0]!._id,
    },
    {
      name: 'Laptops',
      slug: 'laptops',
      parent: createdCategories[0]!._id,
    },
    {
      name: "Men's Clothing",
      slug: 'mens-clothing',
      parent: createdCategories[1]!._id,
    },
    {
      name: "Women's Clothing",
      slug: 'womens-clothing',
      parent: createdCategories[1]!._id,
    },
  ]

  const createdSubcategories = await Category.insertMany(subcategories)
  console.log(
    `Created ${createdCategories.length + createdSubcategories.length} categories`,
  )
  return [...createdCategories, ...createdSubcategories] as ICategory[]
}

const seedProducts = async (categories: ICategory[]): Promise<IProduct[]> => {
  const smartphoneCategory = categories.find(
    (cat) => cat.slug === 'smartphones',
  )
  const laptopCategory = categories.find((cat) => cat.slug === 'laptops')
  const mensClothingCategory = categories.find(
    (cat) => cat.slug === 'mens-clothing',
  )
  const womensClothingCategory = categories.find(
    (cat) => cat.slug === 'womens-clothing',
  )
  const booksCategory = categories.find((cat) => cat.slug === 'books')

  const products = [
    // Electronics
    {
      title: 'iPhone 15 Pro',
      description: 'Latest Apple iPhone with A17 Pro chip and titanium design',
      price: 999.99,
      stock: 50,
      images: ['https://via.placeholder.com/400x400?text=iPhone+15+Pro'],
      category: smartphoneCategory!._id,
    },
    {
      title: 'Samsung Galaxy S24',
      description: 'Flagship Android phone with AI features',
      price: 899.99,
      stock: 30,
      images: ['https://via.placeholder.com/400x400?text=Galaxy+S24'],
      category: smartphoneCategory!._id,
    },
    {
      title: 'MacBook Pro 14"',
      description: 'Powerful laptop with M3 chip for professionals',
      price: 1999.99,
      stock: 25,
      images: ['https://via.placeholder.com/400x400?text=MacBook+Pro'],
      category: laptopCategory!._id,
    },
    {
      title: 'Dell XPS 13',
      description: 'Ultra-portable Windows laptop',
      price: 1299.99,
      stock: 20,
      images: ['https://via.placeholder.com/400x400?text=Dell+XPS'],
      category: laptopCategory!._id,
    },
    // Clothing
    {
      title: 'Classic White T-Shirt',
      description: 'Comfortable cotton t-shirt for everyday wear',
      price: 29.99,
      stock: 100,
      images: ['https://via.placeholder.com/400x400?text=White+Tshirt'],
      category: mensClothingCategory!._id,
    },
    {
      title: 'Denim Jeans',
      description: 'Classic blue denim jeans with perfect fit',
      price: 79.99,
      stock: 75,
      images: ['https://via.placeholder.com/400x400?text=Denim+Jeans'],
      category: mensClothingCategory!._id,
    },
    {
      title: 'Summer Dress',
      description: 'Elegant floral dress perfect for summer',
      price: 89.99,
      stock: 40,
      images: ['https://via.placeholder.com/400x400?text=Summer+Dress'],
      category: womensClothingCategory!._id,
    },
    {
      title: 'Leather Handbag',
      description: 'Premium leather handbag with multiple compartments',
      price: 159.99,
      stock: 25,
      images: ['https://via.placeholder.com/400x400?text=Leather+Bag'],
      category: womensClothingCategory!._id,
    },
    // Books
    {
      title: 'The Great Gatsby',
      description: 'Classic American literature by F. Scott Fitzgerald',
      price: 14.99,
      stock: 200,
      images: ['https://via.placeholder.com/400x400?text=Great+Gatsby'],
      category: booksCategory!._id,
    },
    {
      title: 'Clean Code',
      description: 'A handbook of agile software craftsmanship',
      price: 39.99,
      stock: 80,
      images: ['https://via.placeholder.com/400x400?text=Clean+Code'],
      category: booksCategory!._id,
    },
  ]

  const createdProducts = await Product.insertMany(products)
  console.log(`Created ${createdProducts.length} products`)
  return createdProducts as IProduct[]
}

const seedReviews = async (users: IUser[], products: IProduct[]) => {
  const reviews = [
    {
      user: users[1]!._id, // John
      product: products[0]!._id, // iPhone 15 Pro
      rating: 5,
      comment: 'Amazing phone! The camera quality is outstanding.',
    },
    {
      user: users[2]!._id, // Jane
      product: products[0]!._id, // iPhone 15 Pro
      rating: 4,
      comment: 'Great phone but a bit expensive.',
    },
    {
      user: users[1]!._id, // John
      product: products[2]!._id, // MacBook Pro
      rating: 5,
      comment: 'Perfect for my development work. Fast and reliable.',
    },
    {
      user: users[3]!._id, // Mike
      product: products[4]!._id, // T-Shirt
      rating: 4,
      comment: 'Good quality fabric and comfortable fit.',
    },
    {
      user: users[2]!._id, // Jane
      product: products[6]!._id, // Summer Dress
      rating: 5,
      comment: 'Beautiful dress! Fits perfectly and great quality.',
    },
    {
      user: users[3]!._id, // Mike
      product: products[8]!._id, // Great Gatsby
      rating: 4,
      comment: 'Classic book, well written. Fast delivery.',
    },
  ]

  const createdReviews = await Review.insertMany(reviews)
  console.log(`Created ${createdReviews.length} reviews`)
  return createdReviews
}

const seedCarts = async (users: IUser[], products: IProduct[]) => {
  const carts = [
    {
      user: users[1]!._id, // John
      items: [
        {
          product: products[1]!._id, // Samsung Galaxy S24
          quantity: 1,
          price: products[1]!.price,
        },
        {
          product: products[4]!._id, // T-Shirt
          quantity: 2,
          price: products[4]!.price,
        },
      ],
    },
    {
      user: users[2]!._id, // Jane
      items: [
        {
          product: products[6]!._id, // Summer Dress
          quantity: 1,
          price: products[6]!.price,
        },
        {
          product: products[7]!._id, // Leather Handbag
          quantity: 1,
          price: products[7]!.price,
        },
      ],
    },
  ]

  const createdCarts = await Cart.insertMany(carts)
  console.log(`Created ${createdCarts.length} carts`)
  return createdCarts
}

const seedOrders = async (users: IUser[], products: IProduct[]) => {
  const orders = [
    {
      user: users[1]!._id, // John
      items: [
        {
          product: products[0]!._id, // iPhone 15 Pro
          quantity: 1,
          price: products[0]!.price,
        },
      ],
      shippingAddress: {
        fullName: 'John Doe',
        line1: '123 Main St',
        line2: 'Apt 4B',
        city: 'New York',
        region: 'NY',
        postalCode: '10001',
        country: 'USA',
      },
      status: 'completed',
      total: products[0]!.price,
    },
    {
      user: users[2]!._id, // Jane
      items: [
        {
          product: products[2]!._id, // MacBook Pro
          quantity: 1,
          price: products[2]!.price,
        },
        {
          product: products[9]!._id, // Clean Code
          quantity: 1,
          price: products[9]!.price,
        },
      ],
      shippingAddress: {
        fullName: 'Jane Smith',
        line1: '456 Oak Ave',
        line2: '',
        city: 'Los Angeles',
        region: 'CA',
        postalCode: '90210',
        country: 'USA',
      },
      status: 'shipped',
      total: products[2]!.price + products[9]!.price,
    },
    {
      user: users[3]!._id, // Mike
      items: [
        {
          product: products[4]!._id, // T-Shirt
          quantity: 3,
          price: products[4]!.price,
        },
        {
          product: products[5]!._id, // Jeans
          quantity: 1,
          price: products[5]!.price,
        },
      ],
      shippingAddress: {
        fullName: 'Mike Johnson',
        line1: '789 Pine St',
        line2: '',
        city: 'Chicago',
        region: 'IL',
        postalCode: '60601',
        country: 'USA',
      },
      status: 'pending',
      total: products[4]!.price * 3 + products[5]!.price,
    },
  ]

  const createdOrders = await Order.insertMany(orders)
  console.log(`Created ${createdOrders.length} orders`)
  return createdOrders
}

const seedDatabase = async () => {
  try {
    console.log('Starting database seeding...')

    await connectDB()
    await clearDatabase()

    const users = await seedUsers()
    const categories = await seedCategories()
    const products = await seedProducts(categories)
    const reviews = await seedReviews(users, products)
    const carts = await seedCarts(users, products)
    const orders = await seedOrders(users, products)

    console.log('Database seeding completed successfully!')
    console.log('\nSummary:')
    console.log(`  - Users: ${users.length}`)
    console.log(`  - Categories: ${categories.length}`)
    console.log(`  - Products: ${products.length}`)
    console.log(`  - Reviews: ${reviews.length}`)
    console.log(`  - Carts: ${carts.length}`)
    console.log(`  - Orders: ${orders.length}`)

    console.log('\nTest Accounts:')
    console.log('  Admin: admin@example.com / admin123')
    console.log('  Customer: john@example.com / password123')
    console.log('  Customer: jane@example.com / password123')
    console.log('  Customer: mike@example.com / password123')
  } catch (error) {
    console.error('Error seeding database:', error)
  } finally {
    await mongoose.connection.close()
    console.log('Database connection closed')
    process.exit(0)
  }
}

// Run seeder if called directly
if (require.main === module) {
  seedDatabase()
}

export { seedDatabase }

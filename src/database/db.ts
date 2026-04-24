import mongoose from 'mongoose'

export async function connect(uri: string) {
  mongoose.set('strictQuery', true)
  await mongoose.connect(uri)
  console.log('MongoDB connected')
}

export async function disconnect() {
  await mongoose.disconnect()
  console.log('MongoDB disconnected')
}

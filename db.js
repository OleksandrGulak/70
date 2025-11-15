// db.js
import mongoose from 'mongoose'

const MONGO_URI = process.env.MONGO_URI || 'your-mongodb-atlas-uri'

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    })
    console.log('✅ Підключено до MongoDB через Mongoose')
  } catch (err) {
    console.error('❌ Помилка підключення до MongoDB:', err.message)
    throw err
  }
}

export default connectDB
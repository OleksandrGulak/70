// server.js
import dotenv from 'dotenv'
import app from './app.js'
import connectDB from './db.js'

// Завантаження змінних середовища з .env
dotenv.config()

const PORT = process.env.PORT || 3000

// Підключення до MongoDB через Mongoose
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Сервер запущено на http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error('❌ Не вдалося підключитися до бази даних:', err.message)
  })
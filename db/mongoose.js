// db/mongoose.js
const mongoose = require('mongoose')

const MONGO_URI = process.env.MONGO_URI || 'your-mongodb-atlas-uri'

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})

const db = mongoose.connection

db.on('connected', () => {
  console.log('✅ Mongoose connected to MongoDB Atlas')
})

db.on('error', (err) => {
  console.error('❌ Mongoose connection error:', err)
})

module.exports = mongoose
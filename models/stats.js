// models/stats.js
import mongoose from 'mongoose'

const statsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // зв’язок з моделлю User
    required: true
  },
  score: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    enum: ['math', 'science', 'history', 'other'],
    default: 'other'
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  }
})

const Stats = mongoose.model('Stats', statsSchema)

export default Stats
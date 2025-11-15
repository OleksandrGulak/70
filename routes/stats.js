// routes/stats.js
import express from 'express'
import {
  getAllStats,
  createStat,
  getStatsByUser
} from '../controllers/stats.controller.js'
import authMiddleware from '../middleware/auth.js' // якщо потрібна авторизація

const router = express.Router()

// 🔐 Захищені маршрути (якщо потрібно)
router.get('/', authMiddleware, getAllStats)
router.post('/', authMiddleware, createStat)
router.get('/user/:userId', authMiddleware, getStatsByUser)

export default router
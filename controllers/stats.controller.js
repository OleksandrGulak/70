// controllers/stats.controller.js
import Stats from '../models/stats.js'

// Отримати всі статистики
export const getAllStats = async (req, res) => {
  try {
    const stats = await Stats.find().populate('userId', 'username')
    res.status(200).json(stats)
  } catch (err) {
    console.error('❌ Помилка при отриманні статистики:', err.message)
    res.status(500).json({ error: 'Помилка сервера' })
  }
}

// Створити нову статистику
export const createStat = async (req, res) => {
  try {
    const { userId, score, category } = req.body
    const newStat = new Stats({ userId, score, category })
    await newStat.save()
    res.status(201).json(newStat)
  } catch (err) {
    console.error('❌ Помилка при створенні статистики:', err.message)
    res.status(400).json({ error: 'Невірні дані' })
  }
}

// Отримати статистику по користувачу
export const getStatsByUser = async (req, res) => {
  try {
    const { userId } = req.params
    const stats = await Stats.find({ userId }).sort({ createdAt: -1 })
    res.status(200).json(stats)
  } catch (err) {
    console.error('❌ Помилка при отриманні статистики користувача:', err.message)
    res.status(500).json({ error: 'Помилка сервера' })
  }
}
import express from 'express';
const router = express.Router();
import { getDB } from '../db.js';

//
// 📥 INSERT ONE
//
router.post('/insert-one', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Поле 'email' і 'password' є обов'язковими" });
  }

  try {
    const db = getDB();
    const result = await db.collection('users').insertOne({ email, password });
    res.json({ insertedId: result.insertedId });
  } catch (err) {
    res.status(500).json({ error: "Помилка вставки", details: err.message });
  }
});

//
// 📥 INSERT MANY
//
router.post('/insert-many', async (req, res) => {
  const users = req.body;
  if (!Array.isArray(users) || users.length === 0) {
    return res.status(400).json({ error: "Очікується масив користувачів" });
  }

  const invalid = users.some(u => !u.email || !u.password);
  if (invalid) {
    return res.status(400).json({ error: "Кожен користувач повинен мати 'email' і 'password'" });
  }

  try {
    const db = getDB();
    const result = await db.collection('users').insertMany(users);
    res.json({ insertedCount: result.insertedCount });
  } catch (err) {
    res.status(500).json({ error: "Помилка масової вставки", details: err.message });
  }
});

//
// 🔄 UPDATE ONE
//
router.put('/update-one', async (req, res) => {
  const { filter, update } = req.body;
  if (!filter || !update) {
    return res.status(400).json({ error: "Потрібні поля 'filter' і 'update'" });
  }

  try {
    const db = getDB();
    const result = await db.collection('users').updateOne(filter, { $set: update });
    res.json({ matchedCount: result.matchedCount, modifiedCount: result.modifiedCount });
  } catch (err) {
    res.status(500).json({ error: "Помилка оновлення", details: err.message });
  }
});

//
// 🔄 UPDATE MANY
//
router.put('/update-many', async (req, res) => {
  const { filter, update } = req.body;
  if (!filter || !update) {
    return res.status(400).json({ error: "Потрібні поля 'filter' і 'update'" });
  }

  try {
    const db = getDB();
    const result = await db.collection('users').updateMany(filter, { $set: update });
    res.json({ matchedCount: result.matchedCount, modifiedCount: result.modifiedCount });
  } catch (err) {
    res.status(500).json({ error: "Помилка масового оновлення", details: err.message });
  }
});

//
// 🔁 REPLACE ONE
//
router.put('/replace-one', async (req, res) => {
  const { filter, replacement } = req.body;
  if (!filter || !replacement) {
    return res.status(400).json({ error: "Потрібні поля 'filter' і 'replacement'" });
  }

  try {
    const db = getDB();
    const result = await db.collection('users').replaceOne(filter, replacement);
    res.json({ matchedCount: result.matchedCount, modifiedCount: result.modifiedCount });
  } catch (err) {
    res.status(500).json({ error: "Помилка заміни", details: err.message });
  }
});

//
// ❌ DELETE ONE
//
router.delete('/delete-one', async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: "Поле 'email' є обов'язковим" });
  }

  try {
    const db = getDB();
    const result = await db.collection('users').deleteOne({ email });
    res.json({ deletedCount: result.deletedCount });
  } catch (err) {
    res.status(500).json({ error: "Помилка видалення", details: err.message });
  }
});

//
// ❌ DELETE MANY
//
router.delete('/delete-many', async (req, res) => {
  const { role } = req.body;
  if (!role) {
    return res.status(400).json({ error: "Поле 'role' є обов'язковим" });
  }

  try {
    const db = getDB();
    const result = await db.collection('users').deleteMany({ role });
    res.json({ deletedCount: result.deletedCount });
  } catch (err) {
    res.status(500).json({ error: "Помилка масового видалення", details: err.message });
  }
});

//
// 🔍 FIND
//
router.get('/find', async (req, res) => {
  let filter = {};
  let projection = {};

  try {
    if (req.query.filter) {
      filter = JSON.parse(req.query.filter);
    }
    if (req.query.projection) {
      projection = JSON.parse(req.query.projection);
    }
  } catch (err) {
    return res.status(400).json({ error: "Невірний формат JSON у 'filter' або 'projection'", details: err.message });
  }

  try {
    const db = getDB();
    const results = await db.collection('users').find(filter, { projection }).toArray();
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: "Помилка пошуку", details: err.message });
  }
});

export default router;
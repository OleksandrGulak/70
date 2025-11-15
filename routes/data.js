import express from 'express';
import { ensureAuthenticated } from '../middleware/auth.js';
import User from '../models/user.js';

const router = express.Router();

router.get('/', ensureAuthenticated, async (req, res) => {
  try {
    const users = await User.find();
    res.render('data', { users, currentUser: req.user });
  } catch (err) {
    console.error('❌ Помилка при отриманні користувачів:', err.message);
    res.status(500).send('Помилка сервера');
  }
});

export default router;
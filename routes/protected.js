import express from 'express';
import { ensureAuthenticated } from '../middleware/auth.js';

const router = express.Router();

router.get('/', ensureAuthenticated, (req, res) => {
  res.send(`<h1>Привіт, ${req.user.email}!</h1><p>Це захищена сторінка.</p><a href="/logout">Вийти</a>`);
});

export default router;
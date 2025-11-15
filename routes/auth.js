import express from 'express';
import passport from 'passport';
import User from '../models/user.js';

const router = express.Router();

// Кореневий маршрут → редирект на /login
router.get('/', (req, res) => {
  res.redirect('/login');
});

// Показ форми логіну
router.get('/login', (req, res) => {
  res.render('login', {
    action: '/login',
    buttonText: 'Увійти'
  });
});

// Обробка логіну
router.post('/login', passport.authenticate('local', {
  successRedirect: '/data',
  failureRedirect: '/login'
}));

// Показ форми реєстрації
router.get('/register', (req, res) => {
  res.render('login', {
    action: '/register',
    buttonText: 'Зареєструватися'
  });
});

// Обробка реєстрації
router.post('/register', async (req, res) => {
  const { email, password } = req.body;
  console.log('📥 Отримано реєстрацію:', email);

  try {
    const existingUser = await User.findOne({ email });
    console.log('🔍 Існуючий користувач:', !!existingUser);

    if (existingUser) {
      return res.redirect('/login');
    }

    const newUser = new User({ email, password });
    await newUser.save();
    console.log('✅ Користувача створено:', newUser.email);

    res.redirect('/login');
  } catch (err) {
    console.error('❌ Помилка реєстрації:', err.message);
    res.redirect('/register');
  }
});

// Вихід
router.get('/logout', (req, res) => {
  req.logout(err => {
    if (err) {
      console.error('❌ Помилка виходу:', err.message);
    }
    res.redirect('/login');
  });
});

export default router;
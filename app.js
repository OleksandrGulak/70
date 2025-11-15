// app.js
import express from 'express'
import session from 'express-session'
import passport from 'passport'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import configurePassport from './config/passport.js'

dotenv.config()

const app = express()
const __dirname = path.dirname(fileURLToPath(import.meta.url))

// 🔧 Налаштування шаблонізатора Pug
app.set('view engine', 'pug')
app.set('views', path.join(__dirname, 'views'))

// 🧩 Middleware
app.use(express.urlencoded({ extended: false }))
app.use(express.json())

app.use(session({
  secret: process.env.SESSION_SECRET || 'secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false, // У production: true
    maxAge: 60 * 60 * 1000 // 1 година
  }
}))

// 🔐 Passport.js
app.use(passport.initialize())
app.use(passport.session())
configurePassport(passport)

// 📦 Маршрути (динамічний імпорт)
const authRoutes = (await import('./routes/auth.js')).default
const protectedRoutes = (await import('./routes/protected.js')).default
const dataRoutes = (await import('./routes/data.js')).default
const crudRoutes = (await import('./routes/crud.js')).default
const statsRoutes = (await import('./routes/stats.js')).default

app.use('/', authRoutes)
app.use('/protected', protectedRoutes)
app.use('/data', dataRoutes)
app.use('/crud', crudRoutes)
app.use('/stats', statsRoutes)

export default app
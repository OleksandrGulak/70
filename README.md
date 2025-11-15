## 📘 CRUD API — MongoDB Atlas через Express

Цей розділ описує всі маршрути для створення, оновлення, видалення та читання даних.

🚪 GET /

Опис:  
Кореневий маршрут автоматично перенаправляє користувача на сторінку входу `/login`.

Призначення:
Забезпечує зручний старт для користувача, який відкриває сайт без вказання конкретного шляху.

Приклад: 
Відкривши `http://localhost:3000/` у браузері, ви будете перенаправлені на `http://localhost:3000/login`.

📥 POST /crud/insert-one
Опис: Додає одного користувача  
Тіло запиту:
{ "email": "new@example.com", "password": "123456" }

📥 POST /crud/insert-many
Опис: Додає масив користувачів
Тіло запиту:
[
  { "email": "a@example.com", "password": "111" },
  { "email": "b@example.com", "password": "222" }
]

🔄 PUT /crud/update-one
Опис: Оновлює одного користувача
Тіло запиту:
{
  "filter": { "email": "a@example.com" },
  "update": { "password": "newpass" }
}

🔄 PUT /crud/update-many
Опис: Оновлює багато користувачів
Тіло запиту:
{
  "filter": { "role": "guest" },
  "update": { "role": "user" }
}

🔁 PUT /crud/replace-one
Опис: Повністю замінює документ
Тіло запиту:
{
  "filter": { "email": "a@example.com" },
  "replacement": { "email": "a@example.com", "password": "replaced", "role": "admin" }
}

❌ DELETE /crud/delete-one
Опис: Видаляє одного користувача
Тіло запиту:
{ "email": "a@example.com" }

❌ DELETE /crud/delete-many
Опис: Видаляє багато користувачів
Тіло запиту:
{ "role": "guest" }

🔍 GET /crud/find?filter={...}&projection={...}
Опис: Пошук з фільтром і проекцією
Приклад:
GET /crud/find?filter={"role":"admin"}&projection={"email":1,"_id":0}

## 📊 Маршрути /stats

- POST /stats — створити нову статистику для користувача
- GET /stats — отримати всі статистики
- GET /stats/user/:userId — отримати статистику для конкретного користувача
Усі маршрути захищені через JWT. Потрібен заголовок Authorization: Bearer <токен>


## 📊 Статистика та ефективна обробка даних

Ці маршрути демонструють використання **MongoDB курсорів** і **агрегаційного фреймворку** для ефективної роботи з великими обсягами даних.

---

🔁 GET /stats/stream-users  
Опис: Поступово виводить всіх користувачів через курсор (без завантаження всіх документів у пам’ять).  
Перевага: Підходить для великих колекцій.

📈 GET /stats/user-stats
Опис: Агрегує користувачів за роллю, рахує кількість і обчислює середню довжину пароля.
Повертає: масив об’єктів з _id (роль), count, avgPasswordLength


curl http://localhost:3000/stats/stream-users

## 📦 Встановлення


git clone https://github.com/OleksandrGulak/66.git
npm install

🏁 Запуск
npm start

## 🗂️ Структура проєкту
```
passport-auth-app/
├── config/
│   └── passport.js         # Налаштування Passport
├── controllers/
│   └── stats.controllers.js   
├── db/
│   └── mongoose.js                      
├── middleware/
│   └── auth.js             # Захист маршрутів
├── models/
│   ├── stats.js
│   └── user.js             # Схема користувача
├── routes/
│   ├── crud.js             
│   ├── auth.js             # Реєстрація, логін, вихід
│   ├── data.js             # Захищений маршрут зі списком користувачів
│   ├── stats.js            
│   └── protected.js        # Інші захищені маршрути
├── views/
│   ├── login.pug           # Форма логіну/реєстрації
│   └── data.pug            # Вивід користувачів
├── .env                    # Конфігурація
├── server.js               # Точка входу
├── app.js
├── db.js
└── README.md
```

## 🔐 Захищені маршрути
Використовуй ensureAuthenticated для обмеження доступу:
import { ensureAuthenticated } from '../middleware/auth.js';

router.get('/protected', ensureAuthenticated, (req, res) => {
  res.send('Це захищена сторінка');
});


📚 Технології
- Node.js
- Express
- Passport.js
- MongoDB Atlas + Mongoose
- express-session
- PUG

# 🔥 HabitForge

HabitForge is a full‑stack habit tracking app built to help people create routines they actually stick to. It focuses on simplicity, motivation, and consistency — giving users clear daily actions, visible progress, and gentle encouragement to keep going.

Whether you're trying to drink more water, read daily, or build a fitness routine, HabitForge keeps everything organized and easy to follow.

---

## 🌟 What You Can Do With HabitForge

- 🔐 **Create an account & log in securely** using JWT-based authentication
- 🧠 **Create and manage habits** across 8 different categories
- ✅ **Check in daily with one click** — no friction, no overthinking
- 🔥 **Build streaks** and stay motivated with consecutive-day tracking
- 📊 **View a clean dashboard** showing today’s habits and overall progress
- 🔍 **Search and filter habits** by name, category, or completion status
- 📱 **Use it anywhere** — fully responsive on mobile, tablet, and desktop

---

## 🛠️ Tech Stack

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password security

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router
- Axios

---

## 📦 Getting Started

### Prerequisites

Before you begin, make sure you have:
- Node.js v18 or higher
- A MongoDB Atlas account

---

### Backend Setup

Install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_min_32_chars
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

---

### Frontend Setup

Install dependencies:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend app:

```bash
npm run dev
```

---

## 📝 API Overview

### Authentication
- `POST /api/auth/register` – Register a new user
- `POST /api/auth/login` – Log in
- `GET /api/auth/me` – Get the current logged-in user

### Habits
- `GET /api/habits` – Fetch all habits (supports filters)
- `POST /api/habits` – Create a new habit
- `PUT /api/habits/:id` – Update an existing habit
- `DELETE /api/habits/:id` – Delete a habit
- `POST /api/habits/:id/checkin` – Daily habit check-in

### Dashboard
- `GET /api/dashboard/today` – Today’s habits overview
- `GET /api/dashboard/stats` – Overall habit statistics

---

## 🗂️ Project Structure

```
habitforge/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── pages/
│   │   └── App.jsx
│   └── package.json
└── README.md
```

---

## 👨‍💻 Author
 
GitHub: youneschafi


links:
frontend:https://habitforge-fawn.vercel.app/login
backend:https://habitforge-od9a.onrender.com
# TODO Full-Stack Application (React + Express + MongoDB Atlas)

A complete full-stack **TODO** application built using **React (Vite)** for the frontend and **Express + MongoDB Atlas (Mongoose)** for the backend.  
This single README provides all setup, environment configuration, and running instructions for both sides of the project.

---

## 📁 Project Overview

- **Frontend:** React 18 (Vite)
- **Backend:** Node.js + Express + Mongoose
- **Database:** MongoDB Atlas (Cloud-hosted)
- **Tooling:** npm workspaces, nodemon, CORS, morgan

---

## 📦 Folder Structure

```
todo-fullstack/
├─ README.md
├─ package.json
├─ apps/
│  ├─ server/          # Backend (Express + MongoDB)
│  └─ web/             # Frontend (React + Vite)
```

---

## ⚙️ Environment Variables

Environment variables are **required** for both backend and frontend. Each app includes a committed `.env.example` file — copy it to `.env` and fill values where necessary.

### 🗂️ Backend (`apps/server/.env`)

Example:
```ini
# apps/server/.env.example
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/<db>?retryWrites=true&w=majority
PORT=4000
```

**Notes:**
- Use **MongoDB Atlas**:
    - Create a cluster (free tier available).
    - Create a database user and password.
    - Allow your IP or “Allow Access from Anywhere” under *Network Access*.
    - Copy your connection string from *Connect → Drivers* and paste here.
- Local alternative (optional): `MONGODB_URI=mongodb://127.0.0.1:27017/todos`
- Ensure `.gitignore` contains `.env` so secrets are not committed.

### 💻 Frontend (`apps/web/.env`)

Example:
```ini
# apps/web/.env.example
VITE_API_URL=http://localhost:4000
```

**Notes:**
- Used by Vite at build time to point the frontend to the backend API.
- For deployment, set `VITE_API_URL` to your hosted backend URL.

---

## 🚀 Setup & Run Instructions

### 🧠 1. Clone and install dependencies
```bash
git clone https://github.com/<your-username>/todo-fullstack.git
cd todo-fullstack
npm install
```

### ⚙️ 2. Setup environment files
```bash
cp apps/server/.env.example apps/server/.env
cp apps/web/.env.example apps/web/.env
# Edit MONGODB_URI with your Atlas connection string
```

### 🖥️ 3. Run backend and frontend
```bash
# Run backend
npm run dev -w apps/server
# → http://localhost:4000/health

# Run frontend
npm run dev -w apps/web
# → http://localhost:5173
```

Or run both at once:
```bash
npm run dev
```

---

## 🔌 API Endpoints (Backend)

| Method | Endpoint | Description |
|--------|-----------|-------------|
| GET | /health | Health check |
| GET | /api/todos | List all todos |
| POST | /api/todos | Create a new todo |
| PUT | /api/todos/:id | Update todo |
| PATCH | /api/todos/:id/done | Toggle done |
| DELETE | /api/todos/:id | Delete todo |

**Example:**
```bash
curl -X POST http://localhost:4000/api/todos   -H "Content-Type: application/json"   -d '{"title":"Buy groceries","description":"Milk, eggs, bread"}'
```

---

## 💡 Frontend Features

- Create / Edit / Delete / Toggle todos
- Optimistic UI (instant updates before server confirms)
- Inline error messages and auto-clear after 4 seconds
- Accessible error region (`aria-live="polite"`) for announcements
- Responsive UI with minimal styling and transitions

---

## ⚠️ Assumptions & Limitations

- No authentication (single-user demo)
- Basic form validation (title required, length limits)
- No pagination or filters
- Designed for demo & review — not production hardened

---

## 🧱 Architecture Highlights

- **Backend**
    - Express app with layered structure: routes → controllers → models → middleware
    - Centralized error and 404 handling
    - Mongoose schema validation with timestamps
- **Frontend**
    - React hooks-based functional components
    - Simple state container in `App.jsx`
    - API abstraction layer (`api.js`) for clean HTTP calls
    - Auto-clearing, accessible error messages

---

## 🧩 Monorepo & Scripts

| Command | Description |
|----------|--------------|
| `npm run dev` | Run both frontend + backend |
| `npm run dev -w apps/server` | Run backend only |
| `npm run dev -w apps/web` | Run frontend only |
| `npm run build` | Build both apps |
| `npm run start` | Start backend in prod mode |

---

## 🧾 License

MIT © 2025

---

### 💬 Summary

This README intentionally serves as a **single source of truth** for both frontend and backend.  
It includes setup instructions, environment configuration, API documentation, and deployment notes.  
Following these steps ensures your reviewer can clone, configure, and run the entire project within minutes.

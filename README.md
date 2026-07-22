# 💼 Thangaraj M — MERN Stack Portfolio Website

A full-stack, production-ready, **ATS-friendly portfolio website** built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js). Includes a public-facing portfolio site and a secure JWT-protected **Admin Dashboard** to manage contact messages and projects.

> Built to be showcased in interviews and linked directly from a resume.

---

## 🧱 Tech Stack

| Layer       | Technology                                    |
|------------|------------------------------------------------|
| Frontend   | React.js, Vite, Tailwind CSS, Framer Motion    |
| Backend    | Node.js, Express.js                            |
| Database   | MongoDB (Mongoose ODM)                         |
| Auth       | JWT (JSON Web Tokens), bcrypt.js               |
| HTTP Client| Axios                                          |
| Routing    | React Router DOM                               |
| Icons      | react-icons                                    |
| Notifications | react-hot-toast                            |

---

## 📁 Project Structure

```
advanced-portfolio/
│
├── client/                      # React + Vite frontend
│   ├── public/
│   │   ├── favicon.svg
│   │   └── resume/              # Put your resume PDF here
│   ├── src/
│   │   ├── components/          # Navbar, Hero, About, Skills, Projects, etc.
│   │   ├── pages/                # Home, AdminLogin, AdminDashboard, NotFound
│   │   ├── context/              # ThemeContext (dark/light), AuthContext (JWT)
│   │   ├── data/portfolioData.js # All your editable resume content
│   │   ├── utils/api.js          # Axios instance with JWT interceptor
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── vercel.json
│
├── server/                      # Node + Express backend
│   ├── config/
│   │   ├── db.js                 # MongoDB connection
│   │   └── seed.js               # Seeds admin user + sample projects
│   ├── controllers/              # auth, contact, project logic
│   ├── models/                   # User, Contact, Project (Mongoose schemas)
│   ├── routes/                   # /api/auth, /api/contact, /api/projects
│   ├── middleware/                # JWT auth guard, error handler
│   ├── server.js                  # App entry point
│   ├── .env.example
│   └── render.yaml
│
└── README.md
```

---

## ✨ Features

### Frontend
- ✅ Fully responsive UI (mobile, tablet, desktop)
- ✅ Dark / Light theme toggle (persisted via localStorage)
- ✅ Hero, About, Skills, Projects, Experience, Education, Certificates, Contact sections
- ✅ Resume download button
- ✅ Smooth scroll-triggered animations (Framer Motion)
- ✅ Contact form wired to backend API with toast notifications
- ✅ Projects loaded dynamically from MongoDB (with offline fallback data)

### Backend
- ✅ REST API built with Express.js
- ✅ MongoDB + Mongoose models: `User`, `Contact`, `Project`
- ✅ JWT-based admin authentication (bcrypt password hashing)
- ✅ Centralized error handling + 404 handler
- ✅ Rate limiting (anti-spam on contact form)
- ✅ Helmet + CORS security middleware
- ✅ Seed script to create your first admin account + sample projects

### Admin Dashboard (`/admin/login` → `/admin/dashboard`)
- ✅ Secure JWT login
- ✅ View all contact messages
- ✅ Delete contact messages
- ✅ Add / Delete projects (stored in MongoDB)
- ✅ Logout

---

## 🚀 Getting Started (Local Setup)

### Prerequisites
- [Node.js](https://nodejs.org/) v18+ installed
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (free tier works) **or** local MongoDB installed
- npm (comes with Node.js)

### 1. Clone / Extract the project
Extract the zip and open the `advanced-portfolio` folder in **VS Code**.

### 2. Backend Setup

```bash
cd server
npm install
```

Create your `.env` file (an `.env.example` is already provided — just copy it):

```bash
cp .env.example .env
```

Open `server/.env` and fill in:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/portfolio-db?retryWrites=true&w=majority
JWT_SECRET=your_long_random_secret_string
JWT_EXPIRES_IN=7d
ADMIN_NAME=Thangaraj M
ADMIN_EMAIL=muthuthangaraj2@gmail.com
ADMIN_PASSWORD=choose_a_strong_password
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

> 🔑 Get your `MONGO_URI` from MongoDB Atlas → Database → Connect → "Connect your application".

Seed your admin account + sample projects into MongoDB:

```bash
npm run seed
```

Start the backend server:

```bash
npm run dev
```

Backend will run at: **http://localhost:5000**
Health check: http://localhost:5000/api/health

### 3. Frontend Setup

Open a **new terminal**:

```bash
cd client
npm install
```

The `.env` file is already created pointing to your local backend:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend will run at: **http://localhost:5173**

### 4. Add Your Resume PDF
Place your actual resume PDF inside:
```
client/public/resume/Thangaraj_M_Resume.pdf
```
(This matches the download link already wired up in `src/data/portfolioData.js`.)

### 5. Login to Admin Dashboard
Go to: **http://localhost:5173/admin/login**

Use the `ADMIN_EMAIL` and `ADMIN_PASSWORD` you set in `server/.env` (the ones used by `npm run seed`).

---

## 🔌 API Reference

### Auth
| Method | Endpoint              | Access  | Description           |
|--------|------------------------|---------|------------------------|
| POST   | `/api/auth/login`      | Public  | Admin login → returns JWT |
| GET    | `/api/auth/profile`    | Private | Get logged-in admin profile |

### Contact
| Method | Endpoint              | Access  | Description              |
|--------|------------------------|---------|---------------------------|
| POST   | `/api/contact`         | Public  | Submit contact form       |
| GET    | `/api/contact`         | Private | Get all messages          |
| DELETE | `/api/contact/:id`     | Private | Delete a message          |
| PUT    | `/api/contact/:id/read`| Private | Mark message as read      |

### Projects
| Method | Endpoint              | Access  | Description              |
|--------|------------------------|---------|---------------------------|
| GET    | `/api/projects`       | Public  | Get all projects          |
| GET    | `/api/projects/:id`   | Public  | Get single project        |
| POST   | `/api/projects`       | Private | Create new project        |
| PUT    | `/api/projects/:id`   | Private | Update a project          |
| DELETE | `/api/projects/:id`   | Private | Delete a project          |

> **Private** routes require header: `Authorization: Bearer <token>`

---

## 🌐 Deployment Guide

### Frontend → Vercel
1. Push the `client` folder to a GitHub repo (or the whole monorepo).
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo.
3. Set **Root Directory** to `client`.
4. Framework Preset: **Vite**.
5. Add Environment Variable:
   - `VITE_API_URL` = `https://your-backend.onrender.com/api`
6. Deploy 🚀

### Backend → Render
1. Push the `server` folder to GitHub (or the monorepo).
2. Go to [render.com](https://render.com) → New → Web Service.
3. Connect your repo, set **Root Directory** to `server`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add Environment Variables (same as your local `.env`):
   - `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CLIENT_URL` (set this to your deployed Vercel URL), `NODE_ENV=production`
7. Deploy, then run the seed script once via Render's Shell tab: `npm run seed`

### Database → MongoDB Atlas
1. Create a free cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas).
2. Create a database user + allow network access (0.0.0.0/0 for simplicity, or Render's IP).
3. Copy the connection string into `MONGO_URI` on both local `.env` and Render env vars.

---

## 🛠️ Customizing Your Content

All your personal info (name, about, skills, experience, education, certifications) lives in one file — no need to touch components:

```
client/src/data/portfolioData.js
```

Edit this file anytime to update your portfolio content instantly.

Projects, however, are stored in **MongoDB** and managed via the **Admin Dashboard** (`/admin/dashboard`) — add, view, and delete projects without touching code.

---

## 📋 Scripts Reference

**Root** (`advanced-portfolio/`) — run both servers together
```bash
npm install              # installs concurrently (one-time)
npm run install:all      # installs both server + client dependencies
npm run dev               # runs backend + frontend together
npm run seed               # seeds admin user + sample projects
```

**Backend** (`server/`)
```bash
npm run dev     # Start with nodemon (auto-restart)
npm start       # Start in production mode
npm run seed    # Seed admin user + sample projects into MongoDB
```

**Frontend** (`client/`)
```bash
npm run dev      # Start Vite dev server
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
```

---

## 👤 Author

**Thangaraj M**
📍 Chennai, Tamil Nadu, India
📧 muthuthangaraj2@gmail.com
🔗 [LinkedIn](https://linkedin.com/in/thangarajmuthu2) · [GitHub](https://github.com/thangarajmuthu2)

---

## 📝 License

This project is open-sourced for personal/portfolio use under the MIT License.

# 🦅 SkillNest — Full-Stack Learning Management System

![MERN Stack](https://img.shields.io/badge/Stack-MERN-blueviolet?style=for-the-badge)
![UI Style](https://img.shields.io/badge/UI-Glassmorphism-cyan?style=for-the-badge)
![Architecture](https://img.shields.io/badge/Architecture-Decoupled-green?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**SkillNest** is a full-stack Learning Management System (LMS) built on the MERN stack, featuring a Glassmorphism UI, role-based access control, JWT authentication, and AI-generated course banners. It's designed for both learners and administrators, with separate dashboards, structured course content, and a clean RESTful API.

> Live demo: _coming soon_ · [Report a bug](https://github.com/muditmanglik/SkillNest-Full/issues) · [Request a feature](https://github.com/muditmanglik/SkillNest-Full/issues)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Deployment](#-deployment)
- [Contributing](#-contributing)

---

## ✨ Features

### For Students
- Browse and enroll in courses
- Track progress through structured, time-stamped lessons
- Role-specific dashboard with enrolled course overview

### For Administrators
- Create, edit, and delete courses and lessons
- AI-generated 16:9 course banners (auto-assigned on creation)
- Full control over curriculum structure and learning objectives

### Platform-wide
- **Glassmorphism UI** — translucent cards, gradients, and smooth transitions built with Tailwind CSS
- **JWT Authentication** — secure session management with protected routes
- **Bcrypt Password Hashing** — industry-standard credential storage
- **RBAC** — discrete permissions for `student` and `admin` roles
- **Demo Data Seeder** — one-command database reset and population for development

---

## 🛠️ Tech Stack

| Layer        | Technology            | Purpose                              |
| :----------- | :-------------------- | :----------------------------------- |
| **Frontend** | React 18, Tailwind CSS | Responsive single-page application  |
| **Backend**  | Node.js, Express.js   | RESTful API                          |
| **Database** | MongoDB Atlas         | Document-based data persistence      |
| **Auth**     | JWT, Bcrypt           | Authentication & password hashing    |
| **Icons**    | Lucide-React          | Vector icon system                   |

---

## 🏗️ System Architecture

```mermaid
graph LR
    A[Client — React 18] -- REST API --> B[Server — Node / Express]
    B -- Auth Middleware --> C[JWT / Bcrypt]
    B -- Mongoose ODM --> D[MongoDB Atlas]
    A -- Styling --> E[Tailwind CSS]
```

---

## 📁 Project Structure

```
SkillNest-Full/
├── skillnest-frontend/        # React client
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # Route-level page components
│   │   ├── context/           # Auth & global state
│   │   └── utils/             # API helpers
│   └── .env                   # Frontend environment variables
│
└── skillnest-backend/         # Express API server
    ├── controllers/           # Route handler logic
    ├── models/                # Mongoose schemas
    ├── routes/                # API route definitions
    ├── middleware/            # Auth & error middleware
    ├── seeder.js              # Demo data script
    └── .env                   # Backend environment variables
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- npm or yarn
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (free tier works)

### 1. Clone the repository

```bash
git clone https://github.com/muditmanglik/SkillNest-Full.git
cd SkillNest-Full
```

### 2. Set up the backend

```bash
cd skillnest-backend
npm install
```

Create a `.env` file (see [Environment Variables](#-environment-variables) below), then:

```bash
node seeder.js     # Optional: populate the database with demo data
npm run dev        # Starts API server on http://localhost:5000
```

### 3. Set up the frontend

```bash
cd ../skillnest-frontend
npm install
```

Create a `.env` file, then:

```bash
npm start          # Starts React app on http://localhost:3000
```

---

## 🔐 Environment Variables

### `skillnest-backend/.env`

```env
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

### `skillnest-frontend/.env`

```env
REACT_APP_API_URL=http://localhost:5000/api
```

> **Note:** Never commit `.env` files to version control. They are already listed in `.gitignore`.

---

## 🚢 Deployment

| Service     | Platform           | Notes                              |
| :---------- | :----------------- | :--------------------------------- |
| **Frontend** | [Vercel](https://vercel.com) | Set `REACT_APP_API_URL` in project env settings |
| **Backend**  | [Render](https://render.com) / Heroku | Set all backend env vars in dashboard |
| **Database** | [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) | Whitelist your server's IP address |

---

## 🤝 Contributing

Contributions are welcome! To get started:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

Please open an issue first for significant changes so we can discuss the approach.

---

*Built with precision for the modern learner.*

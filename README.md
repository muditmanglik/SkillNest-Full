# 🎓 SkillNest: Premium MERN Ed-Tech Platform

SkillNest is a comprehensive, professional-grade learning management platform built using the MERN stack. It features a high-impact "Glassmorphism" UI, robust administrative consoles, and an information-dense course curriculum designed for modern learners and educators.

---

## 🏗️ Project Architecture

SkillNest is architected as a decoupled system for maximum scalability and performance:

- **Frontend (`/skillnest-frontend`)**: A high-performance React application utilizing Tailwind CSS for a premium design system. It handles complex state for authentication, course browsing, and student/admin dashboards.
- **Backend (`/skillnest-backend`)**: A secure RESTful API powered by Node.js and Express.js. It manages JWT-based security, persistent course data, and administrative operations via MongoDB.

---

## ✨ Key Features

- **Premium Visual Identity**: High-quality UI with custom AI-generated 16:9 course banners.
- **Deep Curriculum Structure**: Detailed course exploration with lessons, durations, prerequisites, and defined outcomes.
- **Role-Based Dashboards**:
    - **Student**: Track personal enrollments and learning progress.
    - **Admin**: Full control over the course catalog and visitor message management.
- **Secure Communication**: Persistent "Contact Us" portal with database integration for secure inquiry storage.
- **Standardized Auth**: Secure JWT-protected routes and session management.

---

## 🛠️ Tech Stack

- **Frontend**: React, Tailwind CSS, Lucide Icons
- **Backend**: Node.js, Express.js, JWT, Bcrypt
- **Database**: MongoDB (Atlas)
- **Visuals**: AI-Generated Custom Banners

---

## 🚦 Quick Start

### 1. Prerequisite Setup
Ensure you have **Node.js v18+** and a **MongoDB** instance ready.

### 2. Backend Initialization
```bash
cd skillnest-backend
npm install
# Configure your .env (MONGO_URI, JWT_SECRET)
node seeder.js   # Populate initial professional curriculum
npm run dev      # Server starts on port 5000
```

### 3. Frontend Initialization
```bash
cd skillnest-frontend
npm install
# Configure your .env (REACT_APP_API_URL=http://localhost:5000)
npm start        # App starts on port 3000
```

---

## 🚢 Deployment Strategy

- **Backend**: Optimized for [Render](https://render.com).
- **Frontend**: Optimized for [Vercel](https://vercel.com).
- **Database**: Hosted on [MongoDB Atlas](https://www.mongodb.com/atlas).

For detailed technical specifications, please refer to the READMEs within the respective `/skillnest-frontend` and `/skillnest-backend` directories.

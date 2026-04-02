# 🦅 SkillNest | The Future of Digital Education

![MERN Stack](https://img.shields.io/badge/Stack-MERN-blueviolet?style=for-the-badge)
![UI Style](https://img.shields.io/badge/UI-Glassmorphism-cyan?style=for-the-badge)
![Architecture](https://img.shields.io/badge/Architecture-Decoupled-green?style=for-the-badge)

**SkillNest** isn't just a Learning Management System; it's a premium, high-octane digital campus. Built for speed, scaled for growth, and designed with a cutting-edge **Glassmorphism UI**, SkillNest bridges the gap between complex curriculum and seamless user experience.

---

## ✨ The SkillNest Edge

### 🎨 Visual Sovereignty
Step into a workspace that feels alive. SkillNest utilizes a custom design system powered by **Tailwind CSS**, featuring:
- **AI-Driven Visuals**: Every course is paired with high-fidelity, 16:9 AI-generated banners that command attention.
- **Glassmorphism Aesthetic**: Translucent layers, vibrant gradients, and smooth transitions that define modern "Premium" software.

### 🧠 Deep Learning Architecture
We move beyond simple video hosting. Our curriculum engine supports:
- **Granular Lessons**: Time-stamped durations and structured prerequisites.
- **Outcome-Focused**: Clearly defined learning objectives for every module.
- **Interactive Dashboards**: Role-specific nerve centers for both Students and Administrators.

### 🛡️ Enterprise-Grade Security
- **JWT-Protected Core**: Secure session management and route guarding.
- **Bcrypt Hashing**: Industry-standard encryption for user data.
- **RBAC (Role-Based Access Control)**: Discrete permissions for learners and power users.

---

## 🛠️ Technical Powerhouse

| Layer | Technology | Role |
| :--- | :--- | :--- |
| **Frontend** | React 18, Tailwind CSS | High-performance, responsive SPA |
| **Backend** | Node.js, Express.js | Scalable RESTful API gateway |
| **Database** | MongoDB Atlas | JSON-document persistence |
| **Icons** | Lucide-React | Crisp, vector-based visual language |

---

## 🏗️ System Architecture

```mermaid
graph LR
    A[Client - React] -- REST --> B[API - Node/Express]
    B -- Auth --> C[JWT / Bcrypt]
    B -- Data --> D[MongoDB Atlas]
    A -- Styles --> E[Tailwind CSS]
```

---

## 🚦 Rapid Deployment

### 1️⃣ Clone & Prep
```bash
git clone <your-repo-url>
cd SkillNest
```

### 2️⃣ Ignite the Backend
```bash
cd skillnest-backend
npm install
# Configure MONGO_URI & JWT_SECRET in .env
node seeder.js   # Reset & Populate high-quality demo data
npm run dev      # Port 5000
```

### 3️⃣ Launch the Frontend
```bash
cd skillnest-frontend
npm install
# Set REACT_APP_API_URL in .env
npm start        # Port 3000
```

---

## 🎯 Default Power User Credentials
- **Administrator**: `admin@skillnest.com` | `admin123`
- **Standard User**: `user@skillnest.com` | `user123`

---

## 🚢 Production Roadmap
- **Client**: Optimized for **Vercel** edge delivery.
- **Server**: Configured for **Render/Heroku** persistence.
- **DB**: Managed via **MongoDB Atlas** global clusters.

---
*Developed with precision for the modern learner.*

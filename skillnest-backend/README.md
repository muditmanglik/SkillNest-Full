# 🎓 SkillNest Backend

A robust RESTful API for the SkillNest ed-tech platform, engineered with **Node.js**, **Express.js**, and **MongoDB**.

---

## 🚀 Core Features

- **Secure Authentication**: JWT-based login and registration system with password hashing (Bcrypt).
- **Persistent Message System**: Securely stores visitor inquiries from the "Contact Us" portal.
- **Enriched Course Schema**: Supports detailed lesson plans, prerequisites, and learning outcomes.
- **Admin Command Center**: Role-based access control (RBAC) specifically for course management and message retrieval.
- **Production Ready**: Optimized for deployment on Render with CORS configuration.

---

## 🛠️ Prerequisites

- **Node.js**: v18 or higher
- **Database**: MongoDB Atlas or a local MongoDB instance

---

## 📦 Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd skillnest-backend

# 2. Install dependencies
npm install

# 3. Setup Environment
# Create a .env file in the root directory (see table below)
```

---

## ⚙️ Environment Configuration

Create a `.env` file in the project root:

| Variable       | Required | Description                                      |
|----------------|----------|--------------------------------------------------|
| `MONGO_URI`    | ✅        | MongoDB Atlas connection string                  |
| `JWT_SECRET`   | ✅        | Secret string for signing JWTs                   |
| `PORT`         | ❌        | Server port — defaults to `5000`                 |
| `NODE_ENV`     | ❌        | `development` or `production`                    |

---

## 🧪 Data Seeding

The project includes a comprehensive seeder to populate the platform with a professional curriculum and account credentials.

> [!WARNING]
> Running the seeder will reset the `users` and `courses` collections.

```bash
node seeder.js
```

**Default Credentials:**
- **Admin**: `admin@skillnest.com` / `admin123`
- **User**: `user@skillnest.com` / `user123`

---

## 🛰️ API architecture

### Authentication `/api/auth`
- `POST /register`: Create a new account.
- `POST /login`: Securely authenticate and receive a JWT.

### Courses `/api/courses`
- `GET /`: Retrieve the full course catalog.
- `GET /:id`: Fetch granular details for a specific course (including lessons and requirements).
- `POST /` (Admin): Launch a new course.
- `PUT /:id` (Admin): Update course content or banners.
- `DELETE /:id` (Admin): Remove a course.

### Contact `/api/contact`
- `POST /`: Submit a visitor inquiry (Public).
- `GET /` (Admin): Retrieve all stored messages for administrative review.

### Enrollment `/api/enroll`
- `POST /`: Securely enroll in a course (User).
- `GET /me`: List all personal enrollments (User).

---

## 🚢 Deployment

The backend is optimized for **Render**:
1. Connect your repository to a new **Web Service**.
2. **Build**: `npm install`
3. **Start**: `node server.js`
4. Configure all `.env` variables in the dashboard.


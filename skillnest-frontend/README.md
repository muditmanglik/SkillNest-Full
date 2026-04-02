# 💻 SkillNest Frontend

A premium, interactive ed-tech storefront built with **React.js** and **Tailwind CSS**. SkillNest provides a seamless, high-performance learning experience with a focus on modern design and intuitive navigation.

---

## ✨ Key Features

- **Premium UI/UX**: Designed with a "Glassmorphism" aesthetic, featuring smooth transitions, vibrant gradients, and a mobile-first responsive layout.
- **Custom Visual Assets**: Integrated suite of AI-generated 16:9 banners for a professional, cohesive brand identity.
- **Dynamic Content Discovery**: Information-rich course catalog with smart-filtering and descriptive snippets.
- **Student Dashboard**: Personalized tracking of enrolled courses and learning progress.
- **Admin Console**: A robust command center for managing course content and reviewing visitor inquiries.
- **Integrated Contact System**: High-impact inquiry forms connected to a persistent backend database.

---

## 🛠️ Prerequisites

- **Node.js**: v18 or higher
- **Backend**: The [SkillNest Backend](<your-backend-repo-url>) must be operational for data fetching and authentication.

---

## 📦 Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd skillnest-frontend

# 2. Install dependencies
npm install

# 3. Setup Environment
# Create a .env file in the root directory (see table below)
```

---

## ⚙️ Environment Configuration

Create a `.env` file in the project root:

| Variable              | Required | Description                        |
|-----------------------|----------|------------------------------------|
| `REACT_APP_API_URL`   | ✅        | The base URL of your SkillNest API |

---

## 🚀 Available Scripts

| Command           | Description                                  |
|-------------------|----------------------------------------------|
| `npm start`       | Launch the development server on port 3000   |
| `npm run build`   | Generate an optimized production build       |

---

## 🗺️ Application Map

| Feature           | Access Level              | Description                              |
|-------------------|---------------------------|------------------------------------------|
| **Home**          | Public                    | High-impact hero and feature highlights. |
| **Course Catalog**| Public                    | Advanced grid view of all available skills.|
| **Course Details**| Public                    | Enriched curriculum and enrollment CTA.  |
| **Student Hub**   | User                      | Personalized list of enrolled courses.   |
| **Admin Panel**   | Admin                     | Course CRUD and Message Management.      |
| **Contact Portal**| Public                    | Direct line for visitor inquiries.       |

---

## 🚢 Deployment

The frontend is optimized for **Vercel**:
1. Connect your repository to Vercel.
2. Configure `REACT_APP_API_URL` in the environment variables.
3. Vercel will automatically build and deploy your project on every push.


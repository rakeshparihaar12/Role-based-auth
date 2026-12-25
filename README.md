# MERN Role-Based Authentication System

A full-stack authentication system built with the MERN stack featuring JWT authentication, role-based authorization, and separate dashboards for Admin and User.

## 🌐 Live Demo
- https://rolebasedauthinmern.vercel.app/

## 🚀 Features
- User Signup and Login
- JWT-based Authentication
- Password Hashing using Bcrypt
- Role-Based Authorization (Admin/User)
- Protected and Public Routes
- User Dashboard with Profile Details
- Admin Dashboard with All Registered Users
- Persistent Login using LocalStorage
- Secure API Endpoints
- Logout Functionality

## 🛠️ Tech Stack

**Frontend:** React.js, React Router, Axios, Tailwind CSS

**Backend:** Node.js, Express.js, MongoDB, Mongoose

**Authentication:** JWT, Bcrypt.js

**Deployment:** Vercel, Render, MongoDB Atlas

## 📂 Project Structure

```text
MERN-Auth-System/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── services/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── package.json
│
└── README.md
```

## ⚙️ Installation

**1. Clone the repository**
```bash
git clone YOUR_REPOSITORY_URL
```

**2. Backend setup**
```bash
cd backend
npm install
npm run dev
```

**3. Frontend setup**
```bash
cd frontend
npm install
npm run dev
```

Configure environment variables (`MONGO_URI`, `JWT_SECRET`, `VITE_API_URL`) before running.

## 🔐 Security
- Passwords stored as bcrypt hashes.
- JWT verification for protected APIs.
- Role-based middleware for admin access.
- Password excluded from user-list responses.

## 👨‍💻 Author

**Rakesh Kumar Parihaar**

- GitHub: [rakeshparihaar12](https://github.com/rakeshparihaar12)
- LinkedIn: [https://www.linkedin.com/in/rakeshkumar360/]

---

⭐ If you find this project useful, consider giving it a star!

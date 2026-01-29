# 🚀 Full Stack Task Manager Application

A **Full Stack Web Application** developed as part of a **Full Stack Web Development Internship assignment**.  
This project demonstrates real-world implementation of **authentication**, **protected routes**, and **CRUD operations** using modern web technologies.

---

## 📌 Project Overview

The **Task Manager Application** allows users to securely manage their daily tasks.  
Users can register, log in, access a protected dashboard, and perform task operations.

The application follows best practices in **frontend design**, **backend API development**, and **database security**.

---

## 🛠️ Tech Stack

### 🔹 Frontend
- React (Vite)
- React Router DOM
- Axios
- Modern CSS (custom UI styling)

### 🔹 Backend
- Node.js
- Express.js
- JWT (JSON Web Token Authentication)
- bcryptjs (Password hashing)

### 🔹 Database
- MongoDB (Mongoose ODM)

---

## ✨ Features

- ✅ User Registration & Login
- ✅ JWT-based Authentication
- ✅ Protected Routes (Dashboard)
- ✅ Task Management (Create, View, Delete)
- ✅ Secure Password Hashing
- ✅ Logout Functionality
- ✅ Clean & Modern UI

---

## 📂 Project Structure

```
project-fullstack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   └── App.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Setup & Installation

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the **backend** folder:

```env
MONGO_URI=mongodb://127.0.0.1:27017/fullstack_app
JWT_SECRET=your_secret_key
```

Start the backend server:
```bash
npm run dev
```

Backend runs on:
```
http://localhost:5000
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:
```
http://localhost:5173
```

---

## 🔐 API Endpoints

### Authentication
| Method | Endpoint | Description |
|------|---------|------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |

### Tasks (Protected Routes)
| Method | Endpoint | Description |
|------|---------|------------|
| GET | /api/tasks | Get user tasks |
| POST | /api/tasks | Create new task |
| DELETE | /api/tasks/:id | Delete task |

---

## 🔒 Security Implementation

- Passwords hashed using **bcrypt**
- JWT used for authentication
- Protected routes prevent unauthorized access
- Tasks are user-specific

---

## 🎯 Internship Evaluation Coverage

- ✔ Frontend Development (React)
- ✔ Backend API Development (Node + Express)
- ✔ Database Integration (MongoDB)
- ✔ Authentication & Authorization
- ✔ CRUD Operations
- ✔ Clean Code & Folder Structure

---

## 👨‍💻 Author

**Nikhil Jain**  
Full Stack Web Development Intern  

---

### ✅ Ready for Internship Submission 🚀

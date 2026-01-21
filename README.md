# School Management System

This repository contains both the **Backend API** and the **Frontend Dashboard** for the School Management System.

---

## 🎨 Frontend (Dashboard)

The frontend is a modern dashboard interface built for managing school activities.

### 🚀 Live Demo

👉 **[https://devsnest-sabbir-launchfast.vercel.app/dashboard](https://devsnest-sabbir-launchfast.vercel.app/dashboard)**

### 🛠 Tech Stack

- **Framework**: React (Vite)
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Language**: TypeScript

### ⚠️ Important Note

> **The frontend is currently a UI-only demonstration.** It is built with React/JSX, TailwindCSS, and Framer Motion but has **NO BACKEND INTEGRATION** at this stage.

---

## ⚙️ Backend (API)

The backend is a robust REST API built with ExpressJS and TypeScript.

### 🚀 Live API Documentation

The API documentation is available via Swagger UI:
👉 **[https://devsnest-sabbir.onrender.com/api-docs/](https://devsnest-sabbir.onrender.com/api-docs/)**

### 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: ExpressJS
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Documentation**: Swagger (OpenAPI)

### 🔑 Authentication & Usage

Most API endpoints are protected and require an **Authentication Token**.

#### 1. Login to get Access Token

Use the following `curl` command to log in as an admin:

```bash
curl -X 'POST' \
  'https://devsnest-sabbir.onrender.com/auth/login' \
  -H 'accept: */*' \
  -H 'Content-Type: application/json' \
  -d '{
  "email": "admin@school.com",
  "password": "admin123"
}'
```

#### 2. Response Example

Successful login returns the user details and tokens:

```json
{
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@school.com",
    "role": "admin"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### 3. Accessing Protected Routes

Include the `accessToken` in the `Authorization` header for subsequent requests:

```http
Authorization: Bearer <YOUR_ACCESS_TOKEN>
```

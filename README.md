# 🎯 AI-Powered Placement & Interview Platform

> College Major Project | Spring Boot + React.js + MySQL + Spring AI

---

## ✅ Phase 1 — Project Setup & Authentication

### Prerequisites

Make sure these are installed on your machine:

| Tool | Required Version | Check Command |
|------|-----------------|---------------|
| Java | 17+ | `java -version` |
| Maven | 3.9+ | `mvn -version` |
| MySQL | 8.x | `mysql --version` |
| Node.js | 18+ | `node -v` |
| npm | 9+ | `npm -v` |

---

## 🗄️ Step 1: Database Setup

Open MySQL Workbench or terminal and run:

```sql
CREATE DATABASE IF NOT EXISTS placement_db;
```

That's it! Spring Boot will auto-create all tables on first run.

---

## ⚙️ Step 2: Configure Application Properties

Open `backend/src/main/resources/application.properties` and update:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD   ← Change this!
```

---

## ▶️ Step 3: Run the Backend

```bash
cd backend
mvn spring-boot:run
```

You should see: `Started PlacementApplication on port 8080`

---

## ▶️ Step 4: Run the Frontend

Open a **new terminal** and run:

```bash
cd frontend
npm install
npm run dev
```

Open your browser: **http://localhost:5173**

---

## 🧪 Testing the API (Postman / curl)

### Register a Student
```
POST http://localhost:8080/api/auth/register
Content-Type: application/json

{
  "fullName": "Akash Sharma",
  "email": "akash@college.edu",
  "password": "password123",
  "role": "STUDENT"
}
```

### Login
```
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "email": "akash@college.edu",
  "password": "password123"
}
```

### Get Current User (Protected Route)
```
GET http://localhost:8080/api/user/me
Authorization: Bearer <paste JWT token from login response>
```

### Health Check
```
GET http://localhost:8080/api/auth/test
```

---

## 📁 Project Structure

```
ai-placement/
├── README.md
├── backend/                          ← Spring Boot (port 8080)
│   ├── pom.xml                       ← Maven dependencies
│   └── src/main/java/com/placement/backend/
│       ├── PlacementApplication.java ← Main entry point
│       ├── config/
│       │   └── SecurityConfig.java   ← JWT + CORS + Security rules
│       ├── controller/
│       │   ├── AuthController.java   ← /api/auth/* endpoints
│       │   └── UserController.java   ← /api/user/* endpoints
│       ├── dto/                      ← Data Transfer Objects
│       │   ├── LoginRequest.java
│       │   ├── RegisterRequest.java
│       │   └── AuthResponse.java
│       ├── entity/                   ← JPA Entities (DB tables)
│       │   ├── Role.java             ← STUDENT / ADMIN enum
│       │   ├── User.java             ← users table
│       │   └── StudentProfile.java   ← student_profiles table
│       ├── repository/               ← Database queries (Spring Data JPA)
│       │   ├── UserRepository.java
│       │   └── StudentProfileRepository.java
│       ├── security/                 ← JWT implementation
│       │   ├── JwtUtil.java          ← Token generate/validate
│       │   ├── JwtAuthFilter.java    ← Filter every HTTP request
│       │   └── UserDetailsServiceImpl.java
│       └── service/
│           └── AuthService.java      ← Register/Login business logic
│
└── frontend/                         ← React + Vite (port 5173)
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── App.jsx                   ← Routing
        ├── index.css                 ← Global styles
        ├── main.jsx                  ← React entry point
        ├── api/
        │   └── axios.js              ← HTTP client with JWT interceptor
        ├── context/
        │   └── AuthContext.jsx       ← Global auth state
        ├── components/
        │   └── ProtectedRoute.jsx    ← Route guard
        └── pages/
            ├── Login.jsx
            ├── Register.jsx
            └── Dashboard.jsx
```

---

## 🗺️ Phase Roadmap

| Phase | Features | Status |
|-------|---------|--------|
| **1** | Project setup, JWT Auth, Login/Register UI | ✅ **Current** |
| **2** | Student profile, Resume PDF upload, AI resume analysis | 🔜 Next |
| **3** | Job postings, Student-Job matching, Skill gap detection | 🔜 |
| **4** | DSA, Aptitude & Technical tests | 🔜 |
| **5** | AI Mock Interview (question gen + answer eval) | 🔜 |
| **6** | Dashboards, Placement readiness score, Application tracking | 🔜 |

---

## 🔐 How JWT Auth Works (for Viva)

```
1. Student registers → password is BCrypt-hashed → saved in DB
2. Student logs in → server verifies password → generates JWT token
3. React stores JWT in localStorage
4. Every API call → Axios adds "Authorization: Bearer <token>" header
5. JwtAuthFilter validates token on every request
6. If token invalid/expired → 401 → auto redirect to login
```

---

## 💡 Common Issues

| Problem | Solution |
|---------|----------|
| MySQL connection refused | Make sure MySQL is running: `net start mysql` |
| Port 8080 already in use | Kill process or change port in application.properties |
| CORS error in browser | Vite proxy is configured — use `http://localhost:5173` |
| `mvn` not found | Add Maven to PATH or use `./mvnw` |

# Student Management System - Complete Project Structure

## Project Overview
Full-stack Student Management System with React frontend and Node.js/Express backend with PostgreSQL database.

## Complete Directory Structure

```
student-management-system/
├── frontend/ (React Application)
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   ├── README.md
│   ├── .azure/
│   │   └── deployment-plan.md
│   ├── src/
│   │   ├── main.jsx
│   │   ├── index.css
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Students.jsx
│   │   │   ├── AddStudent.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── About.jsx
│   │   │   └── Contact.jsx
│   │   ├── context/
│   │   │   ├── ThemeContext.jsx
│   │   │   └── ToastContext.jsx
│   │   └── data/
│   │       └── students.js
│   └── node_modules/
│
├── backend/ (Node.js/Express API)
│   ├── .env
│   ├── package.json
│   ├── server.js
│   ├── db.js
│   ├── README.md
│   ├── controllers/
│   │   └── studentController.js
│   ├── routes/
│   │   └── students.js
│   └── sql/
│       └── schema.sql
│
└── DATABASE_SETUP.md
```

## Frontend Files (React + Vite)

### Root Files
- **index.html** - HTML entry point
- **package.json** - Frontend dependencies (React, Vite, React Router, TailwindCSS, Framer Motion, Lucide React)
- **package-lock.json** - Dependency lock file
- **postcss.config.js** - PostCSS configuration
- **tailwind.config.js** - TailwindCSS configuration with custom colors
- **vite.config.js** - Vite configuration
- **README.md** - Frontend documentation

### Source Files (src/)
- **main.jsx** - React entry point
- **index.css** - Global styles and Tailwind directives
- **App.jsx** - Main app component with routing

### Components (src/components/)
- **Navbar.jsx** - Navigation bar with links to all pages
- **Footer.jsx** - Footer with links and social icons

### Pages (src/pages/)
- **Home.jsx** - Landing page with hero section and features
- **Students.jsx** - Student list with search, table/card views, CRUD operations
- **AddStudent.jsx** - Form to add new students with validation
- **Dashboard.jsx** - Statistics dashboard with charts
- **About.jsx** - About page with system information
- **Contact.jsx** - Contact form and information

### Context (src/context/)
- **ThemeContext.jsx** - Theme management (light mode only)
- **ToastContext.jsx** - Toast notification system

### Data (src/data/)
- **students.js** - Student data with localStorage persistence functions

## Backend Files (Node.js + Express + PostgreSQL)

### Root Files
- **.env** - Environment variables (DB credentials, server port)
- **package.json** - Backend dependencies (Express, pg, cors, dotenv, nodemon)
- **server.js** - Express server entry point (port 5000)
- **db.js** - PostgreSQL connection pool
- **README.md** - Backend documentation with API endpoints

### Controllers (backend/controllers/)
- **studentController.js** - CRUD operations with auto-generated admission numbers

### Routes (backend/routes/)
- **students.js** - Express routes for student endpoints

### SQL (backend/sql/)
- **schema.sql** - Database schema with students table, indexes, and triggers

## Database Schema

### Students Table
```sql
CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  admission_number VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  phone VARCHAR(15),
  course VARCHAR(100),
  year VARCHAR(20),
  address TEXT,
  photo_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Features
- Auto-generated admission numbers (format: ADM20260001, ADM20260002, etc.)
- Indexes on admission_number and email for faster queries
- Auto-updating updated_at timestamp

## Frontend Technologies
- React 18.3.1
- Vite 5.1.6
- React Router DOM 6.22.0
- TailwindCSS 3.4.1
- Framer Motion 11.0.0
- Lucide React 0.344.0

## Backend Technologies
- Node.js
- Express.js 4.18.2
- PostgreSQL (pg 8.11.3)
- CORS 2.8.5
- dotenv 16.3.1
- nodemon 3.0.1

## API Endpoints

### GET /students
Fetch all students

### GET /students/:id
Fetch one student by id

### POST /students
Add new student (auto-generates admission number)

### PUT /students/:id
Update student details

### DELETE /students/:id
Delete student by id

## Frontend Pages
- **Home** - Landing page
- **Students** - View all students with search and filters
- **Add Student** - Form to add new students
- **Dashboard** - Statistics and analytics
- **About** - System information
- **Contact** - Contact form

## Setup Instructions

### Frontend Setup
```bash
cd student-management-system
npm install
npm run dev
```
Frontend runs on http://localhost:5173

### Backend Setup
```bash
cd backend
npm install
# Update .env with PostgreSQL credentials
# Run schema.sql in PostgreSQL
npm run dev
```
Backend runs on http://localhost:5000

### Database Setup
1. Install PostgreSQL
2. Create database: `student_management`
3. Run schema.sql to create tables
4. Update .env with database credentials

## Current Location
All files are located at:
**C:\Users\ishak\CascadeProjects\student-management-system\**

To save the entire project:
1. Copy the entire `student-management-system` folder
2. Paste it to your desired location
3. Follow setup instructions in each folder's README.md

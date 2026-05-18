# Student Management System Backend

Backend API for Student Management System built with Node.js, Express.js, and PostgreSQL.

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Edit the `.env` file with your PostgreSQL credentials:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=student_management
DB_USER=postgres
DB_PASSWORD=your_password_here
PORT=5000
```

## PostgreSQL Setup

### 1. Create Database

Connect to PostgreSQL and create the database:

```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE student_management;

-- Exit
\q
```

### 2. Run Schema

Run the schema.sql file to create the students table:

```bash
psql -U postgres -d student_management -f sql/schema.sql
```

Or manually run the SQL commands:

```sql
-- Connect to the database
psql -U postgres -d student_management

-- Create students table
CREATE TABLE IF NOT EXISTS students (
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

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_students_admission_number ON students(admission_number);
CREATE INDEX IF NOT EXISTS idx_students_email ON students(email);

-- Create trigger for auto-updating updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_students_updated_at
  BEFORE UPDATE ON students
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

## Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### GET /students
Fetch all students

**Response:**
```json
{
  "success": true,
  "count": 8,
  "data": [
    {
      "id": 1,
      "admission_number": "ADM20260001",
      "name": "John Smith",
      "email": "john.smith@university.edu",
      "phone": "+1 234-567-8901",
      "course": "Computer Science",
      "year": "3rd Year",
      "address": "123 Main St, City, State 12345",
      "photo_url": "https://example.com/photo.jpg",
      "created_at": "2026-05-18T10:00:00.000Z",
      "updated_at": "2026-05-18T10:00:00.000Z"
    }
  ]
}
```

### GET /students/:id
Fetch one student by id

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "admission_number": "ADM20260001",
    "name": "John Smith",
    "email": "john.smith@university.edu",
    "phone": "+1 234-567-8901",
    "course": "Computer Science",
    "year": "3rd Year",
    "address": "123 Main St, City, State 12345",
    "photo_url": "https://example.com/photo.jpg",
    "created_at": "2026-05-18T10:00:00.000Z",
    "updated_at": "2026-05-18T10:00:00.000Z"
  }
}
```

### POST /students
Add new student (admission number is auto-generated)

**Request Body:**
```json
{
  "name": "Sarah Johnson",
  "email": "sarah.johnson@university.edu",
  "phone": "+1 234-567-8902",
  "course": "Data Science",
  "year": "2nd Year",
  "address": "456 Oak Ave, City, State 12345",
  "photo_url": "https://example.com/sarah.jpg"
}
```

**Required fields:** `name`, `course`, `year`

**Response:**
```json
{
  "success": true,
  "message": "Student created successfully",
  "data": {
    "id": 9,
    "admission_number": "ADM20260009",
    "name": "Sarah Johnson",
    "email": "sarah.johnson@university.edu",
    "phone": "+1 234-567-8902",
    "course": "Data Science",
    "year": "2nd Year",
    "address": "456 Oak Ave, City, State 12345",
    "photo_url": "https://example.com/sarah.jpg",
    "created_at": "2026-05-18T10:00:00.000Z",
    "updated_at": "2026-05-18T10:00:00.000Z"
  }
}
```

### PUT /students/:id
Update student details (admission number cannot be changed)

**Request Body:**
```json
{
  "name": "Sarah Johnson",
  "email": "sarah.new@university.edu",
  "phone": "+1 234-567-8999",
  "course": "Data Science",
  "year": "3rd Year",
  "address": "789 Pine Rd, City, State 12345",
  "photo_url": "https://example.com/sarah-new.jpg"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Student updated successfully",
  "data": {
    "id": 9,
    "admission_number": "ADM20260009",
    "name": "Sarah Johnson",
    "email": "sarah.new@university.edu",
    "phone": "+1 234-567-8999",
    "course": "Data Science",
    "year": "3rd Year",
    "address": "789 Pine Rd, City, State 12345",
    "photo_url": "https://example.com/sarah-new.jpg",
    "created_at": "2026-05-18T10:00:00.000Z",
    "updated_at": "2026-05-18T10:05:00.000Z"
  }
}
```

### DELETE /students/:id
Delete student by id

**Response:**
```json
{
  "success": true,
  "message": "Student deleted successfully",
  "data": {
    "id": 9,
    "admission_number": "ADM20260009",
    "name": "Sarah Johnson",
    "email": "sarah.new@university.edu",
    "phone": "+1 234-567-8999",
    "course": "Data Science",
    "year": "3rd Year",
    "address": "789 Pine Rd, City, State 12345",
    "photo_url": "https://example.com/sarah-new.jpg",
    "created_at": "2026-05-18T10:00:00.000Z",
    "updated_at": "2026-05-18T10:05:00.000Z"
  }
}
```

## Sample API Test Data

### Test POST /students

```bash
curl -X POST http://localhost:5000/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Michael Brown",
    "email": "michael.brown@university.edu",
    "phone": "+1 234-567-8903",
    "course": "Software Engineering",
    "year": "4th Year",
    "address": "789 Pine Rd, City, State 12345",
    "photo_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael"
  }'
```

### Test GET /students

```bash
curl http://localhost:5000/students
```

### Test GET /students/:id

```bash
curl http://localhost:5000/students/1
```

### Test PUT /students/:id

```bash
curl -X PUT http://localhost:5000/students/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "email": "john.smith@university.edu",
    "phone": "+1 234-567-8999",
    "course": "Computer Science",
    "year": "3rd Year",
    "address": "123 Main St, City, State 12345",
    "photo_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=John"
  }'
```

### Test DELETE /students/:id

```bash
curl -X DELETE http://localhost:5000/students/1
```

## Features

- Auto-generated unique admission numbers (format: ADM20260001, ADM20260002, etc.)
- PostgreSQL connection pooling for better performance
- CORS enabled for cross-origin requests
- JSON middleware for parsing request bodies
- Proper error handling with meaningful error messages
- Indexes on admission_number and email for faster queries
- Auto-updating updated_at timestamp
- Clean JSON responses with success/failure indicators

## Project Structure

```
backend/
├── server.js              # Main entry point
├── db.js                  # PostgreSQL connection pool
├── .env                   # Environment variables
├── package.json           # Dependencies and scripts
├── routes/
│   └── students.js        # Student routes
├── controllers/
│   └── studentController.js # Student CRUD operations
└── sql/
    └── schema.sql         # Database schema
```

## Error Handling

The API returns appropriate HTTP status codes:
- 200: Success
- 201: Created
- 400: Bad Request (validation error)
- 404: Not Found
- 409: Conflict (duplicate admission number)
- 500: Internal Server Error

All error responses include:
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

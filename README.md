# Student Management System - MERN Mini Project

A beginner-friendly CRUD project built with MongoDB, Express, React, and Node.js.

## Requirements
- Node.js (LTS)
- npm
- MongoDB Community Server running locally OR a MongoDB Atlas connection string

## 1. Start MongoDB
For a local MongoDB installation, start the MongoDB service using the method for your operating system. The default connection used by this project is:
`mongodb://127.0.0.1:27017/student_management`


## 2. Start the backend
Open a terminal:
```bash
cd student-management-mern/backend
npm install
```
Create a `.env` file by copying `.env.example` and keep these values for local MongoDB:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/student_management
```
Start the backend:
```bash
npm run dev
```
Expected message:
`MongoDB connected successfully`
`Server running at http://localhost:5000`

Check `http://localhost:5000` in your browser.

## 3. Start the frontend
Open a second terminal:
```bash
cd student-management-mern/frontend
npm install
npm run dev
```
Open the local URL printed by Vite, normally `http://localhost:5173`.

## Features
- Create student
- Read/list students
- Update student
- Delete student
- Search by name, email, or course
- Form validation and duplicate-email handling

## API endpoints
Base URL: `http://localhost:5000/api/students`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Get all students |
| GET | `/?search=aditi` | Search students |
| GET | `/:id` | Get one student |
| POST | `/` | Create student |
| PUT | `/:id` | Update student |
| DELETE | `/:id` | Delete student |

Example POST body:
```json
{
  "name": "Aditi Sharma",
  "email": "aditi@example.com",
  "age": 21,
  "course": "M.Sc. Computer Applications",
  "phone": "9876543210"
}
```

## Common issues
- **MongoDB connection error:** Ensure MongoDB is running and `MONGODB_URI` is correct.
- **Port already in use:** Change `PORT` in backend `.env`, then update `API_URL` in `frontend/src/services/studentService.js` to match.
- **CORS error:** Keep the frontend running on `http://localhost:5173`, or update the allowed origin in `backend/server.js`.
- **Email already exists:** Each student email must be unique.
- **No students shown:** Add a student through the form; records are saved in MongoDB.

## Notes
This is an educational mini project. It does not include authentication, role-based access, pagination, or production deployment hardening.

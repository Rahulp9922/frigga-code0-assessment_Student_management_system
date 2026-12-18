# Student Management System - MERN Mini Project
# StudentDesk — Student Management System

A beginner-friendly CRUD project built with MongoDB, Express, React, and Node.js.
StudentDesk is a full-stack student record management app built with the MERN stack (MongoDB, Express, React, and Node.js). I built it as a clean, practical CRUD project for adding, searching, editing, and removing student records from a single dashboard without extra bloat.

## Requirements
- Node.js (LTS)
- npm
- MongoDB Community Server running locally OR a MongoDB Atlas connection string
---

## 1. Start MongoDB
For a local MongoDB installation, start the MongoDB service using the method for your operating system. The default connection used by this project is:
`mongodb://127.0.0.1:27017/student_management`
## Features & Functionality

- **Add new students** with full name, email, age, course, and optional phone number.
- **View all records** in a structured table sorted by most recently added, along with a live student counter.
- **Live search** across student name, email, and course (debounced by 300 ms so it doesn't spam the backend on every keystroke).
- **Edit existing records** right inside the same form, with automatic scroll-to-form and a cancel option.
- **Delete with confirmation** so records aren't wiped by an accidental click.
- **Validation & duplicate protection** on both the form and the backend (valid email format, age between 1 and 120, and unique email enforcement with a clear error message instead of a raw crash).
- **Feedback alerts** showing temporary success banners and clear error messages when something goes wrong.


---

## Technologies Used

**Frontend**
- React 18
- Vite 6
- Plain CSS (`App.css`)
- Fetch API (via a dedicated service layer)

**Backend**
- Node.js & Express 4
- Mongoose 8 (MongoDB ODM)
- `cors` (configured for the Vite dev server origin)
- `dotenv` for environment configuration
- `nodemon` for local development auto-restarts

**Database**
- MongoDB (local MongoDB Community Server or MongoDB Atlas)

---

## Application Architecture

The project is split into two independent parts—an Express REST API (`backend/`) and a React single-page app (`frontend/`):

```text
student-management-mern/
├── backend/
│   ├── config/
│   │   └── db.js                  # Connects to MongoDB via MONGODB_URI
│   ├── controllers/
│   │   └── studentController.js   # Request handlers, search filter, validation & error mapping
│   ├── models/
│   │   └── Student.js             # Mongoose schema & field validation rules
│   ├── routes/
│   │   └── studentRoutes.js       # /api/students REST endpoints
│   ├── package.json
│   └── server.js                  # Express setup, CORS, JSON parsing, error fallback
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── StudentForm.jsx    # Add / Edit student form
│   │   │   └── StudentList.jsx    # Records table and empty state
│   │   ├── services/
│   │   │   └── studentService.js  # Fetch wrapper for /api/students
│   │   ├── App.jsx                # App state, debounced search, alerts, CRUD wiring
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

**How a request flows:**
1. User interacts with `StudentForm` or `StudentList` in React (`http://localhost:5173`).
2. `App.jsx` calls helper functions in `studentService.js`, which send JSON requests to `http://localhost:5000/api/students`.
3. Express routes the request through `studentRoutes.js` to `studentController.js`.
4. Mongoose validates the payload against the `Student` schema and reads/writes to MongoDB.
5. The API returns JSON (or a descriptive `400`/`404`/`409` message), and the UI updates the table and banner.

### API Endpoints

Base URL: `http://localhost:5000/api/students`

| Method | Route | Description |
|---|---|---|
| `GET` | `/` | Fetch all students (newest first) |
| `GET` | `/?search=aditi` | Filter students by name, email, or course |
| `GET` | `/:id` | Fetch a single student by ID |
| `POST` | `/` | Create a new student |
| `PUT` | `/:id` | Update a student by ID |
| `DELETE` | `/:id` | Delete a student by ID |

---

## Setup & Installation

## . Start the backend
Open a terminal:

### Prerequisites
- **Node.js** (LTS version recommended) and **npm**
- **MongoDB** running locally (`mongodb://127.0.0.1:27017`) or a **MongoDB Atlas** connection string

### 1. Clone the repository
```bash
cd student-management-mern/backend
git clone https://github.com/<your-username>/student-management-mern.git
cd student-management-mern
```

### 2. Install backend dependencies & configure `.env`
```bash
cd backend
npm install
```
Create a `.env` file by copying `.env.example` and keep these values for local MongoDB:

Create a file named `.env` inside the `backend/` folder:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/student_management
```
Start the backend:
*(If you're using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.)*

### 3. Install frontend dependencies
```bash
npm run dev
cd ../frontend
npm install
```
Expected message:
`MongoDB connected successfully`
`Server running at http://localhost:5000`

Check `http://localhost:5000` in your browser.
---

## 3. Start the frontend
Open a second terminal:
## Running the Application

You'll need two terminal windows—one for the backend and one for the frontend.

**Terminal 1 — Start the backend:**
```bash
cd student-management-mern/frontend
npm install
cd backend
npm run dev
```
Open the local URL printed by Vite, normally `http://localhost:5173`.
You should see:
```text
MongoDB connected successfully
Server running at http://localhost:5000
```

## Features
- Create student
- Read/list students
- Update student
- Delete student
- Search by name, email, or course
- Form validation and duplicate-email handling
**Terminal 2 — Start the frontend:**
```bash
cd frontend
npm run dev
```
Open the URL printed by Vite in your browser (by default `http://localhost:5173`).

## API endpoints
Base URL: `http://localhost:5000/api/students`
---

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Get all students |
| GET | `/?search=aditi` | Search students |
| GET | `/:id` | Get one student |
| POST | `/` | Create student |
| PUT | `/:id` | Update student |
| DELETE | `/:id` | Delete student |
## Screenshots & Quick Demonstration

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
> *Add screenshots of your running app in a `screenshots/` folder and link them below before sharing your repo.*

## Common issues
- **MongoDB connection error:** Ensure MongoDB is running and `MONGODB_URI` is correct.
- **Port already in use:** Change `PORT` in backend `.env`, then update `API_URL` in `frontend/src/services/studentService.js` to match.
- **CORS error:** Keep the frontend running on `http://localhost:5173`, or update the allowed origin in `backend/server.js`.
- **Email already exists:** Each student email must be unique.
- **No students shown:** Add a student through the form; records are saved in MongoDB.
- **Main Dashboard (Add Form + Student Table):**
  `![StudentDesk Dashboard](screenshots/dashboard.png)`
- **Editing & Search in Action:**
  `![Search and Edit Student](screenshots/edit-search.png)`

## Notes
This is an educational mini project. It does not include authentication, role-based access, pagination, or production deployment hardening.
### Short Walkthrough
1. **Add a student:** Fill in Name, Email, Age, Course, and an optional Phone number in the left panel, then click **Add student**. The record appears immediately in the table and increments the **Students listed** counter.
2. **Search:** Type a name, email, or course into **Search students...**—the list filters automatically after a short 300 ms pause.
3. **Edit:** Click **Edit** on any row to load that student's details into the form, update the fields, and click **Save changes** (or **Cancel** to exit edit mode).
4. **Delete:** Click **Delete** on a row and confirm the prompt to remove the record from MongoDB.

---

## AI Development Experience (Using Code0)

I used **Code0** as a coding partner throughout building and polishing this project. Rather than treating it like a one-shot code generator, I worked with it step by step—scaffolding parts of the app, asking it to explain or tighten up error handling, and using it to debug environment issues when things broke locally. It saved a lot of repetitive setup time while still letting me review and understand every file in the codebase.

### Specific Tasks Where I Used Code0

1. **Designing the Mongoose Schema & Controller Error Handling**
   Used Code0 to structure `Student.js` with clean validation rules (email regex, age bounds, trimmed fields) and handle MongoDB duplicate key errors (`11000`) in `studentController.js` so duplicate emails return a helpful `409` message instead of a generic `500` error.

2. **Building the React State & Debounced Search Flow**
   Used Code0 to wire `App.jsx` with `StudentForm` and `StudentList`, including the 300 ms debounced search effect, edit-mode state handoff, and timed success/error alert banners.

3. **Debugging the `MONGODB_URI` Undefined Crash**
   When `nodemon server.js` crashed with `The uri parameter to openUri() must be a string, got "undefined"`, Code0 traced it to `.env` sitting inside an accidental `.gitignore` folder instead of `backend/.env`, moved it to the right location, and verified the MongoDB connection.

4. **Cleaning Up `.gitignore` & Preparing the Repo for GitHub**
   Used Code0 to spot that `node_modules` and `.env` were tracked in Git, replace the `.gitignore` folder with a proper `.gitignore` file, and outline the exact Git steps to clean the commit before pushing to GitHub.

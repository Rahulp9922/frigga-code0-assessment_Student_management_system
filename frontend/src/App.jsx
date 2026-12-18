import { useCallback, useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadStudents = useCallback(async (searchText = "") => {
    setLoading(true);
    try {
      const data = await getStudents(searchText);
      setStudents(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadStudents(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search, loadStudents]);

  const showMessage = (text) => {
    setMessage(text);
    setError("");
    window.setTimeout(() => setMessage(""), 3000);
  };

  const handleSubmit = async (studentData) => {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, studentData);
        setEditingStudent(null);
        showMessage("Student updated successfully.");
      } else {
        await createStudent(studentData);
        showMessage("Student added successfully.");
      }
      await loadStudents(search);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const handleDelete = async (student) => {
    const confirmed = window.confirm(`Delete ${student.name}? This cannot be undone.`);
    if (!confirmed) return;

    try {
      await deleteStudent(student._id);
      if (editingStudent?._id === student._id) setEditingStudent(null);
      showMessage("Student deleted successfully.");
      await loadStudents(search);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => setEditingStudent(null);

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <span>Student<span className="brand-light">Desk</span></span>
        </div>
        <span className="topbar-label">STUDENT ADMINISTRATION</span>
      </header>

      <section className="page-intro">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Student Management</h1>
          <p className="intro-copy">Manage student records in one simple place.</p>
        </div>
        <div className="student-count">
          <span className="count-number">{students.length}</span>
          <span className="count-label">Students listed</span>
        </div>
      </section>

      {message && <div className="alert success-alert">{message}</div>}
      {error && <div className="alert error-alert">{error}</div>}

      <div className="content-grid">
        <StudentForm
          editingStudent={editingStudent}
          onSubmit={handleSubmit}
          onCancel={cancelEdit}
        />

        <section className="panel records-panel">
          <div className="records-header">
            <div>
              <h2>Student records</h2>
              <p>All registered students</p>
            </div>
            <input
              className="search-input"
              type="search"
              placeholder="Search students..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          {loading ? (
            <div className="loading-state">Loading students...</div>
          ) : (
            <StudentList
              students={students}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </section>
      </div>

      <footer>StudentDesk · MERN Stack Mini Project</footer>
    </main>
  );
}

export default App;

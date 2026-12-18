function StudentList({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">▤</div>
        <h3>No students found</h3>
        <p>Add a student using the form or change your search.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Age</th>
            <th>Course</th>
            <th>Phone</th>
            <th className="actions-heading">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>
                <div className="student-name">{student.name}</div>
                <div className="student-email">{student.email}</div>
              </td>
              <td>{student.age}</td>
              <td>{student.course}</td>
              <td>{student.phone || "—"}</td>
              <td>
                <div className="row-actions">
                  <button
                    className="edit-button"
                    type="button"
                    onClick={() => onEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-button"
                    type="button"
                    onClick={() => onDelete(student)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;

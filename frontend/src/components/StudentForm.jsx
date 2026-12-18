import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  email: "",
  age: "",
  course: "",
  phone: ""
};

function StudentForm({ editingStudent, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name || "",
        email: editingStudent.email || "",
        age: String(editingStudent.age || ""),
        course: editingStudent.course || "",
        phone: editingStudent.phone || ""
      });
    } else {
      setFormData(emptyForm);
    }
  }, [editingStudent]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await onSubmit({
        ...formData,
        age: Number(formData.age)
      });
      setFormData(emptyForm);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h2>{editingStudent ? "Update student" : "Add a student"}</h2>
          <p>Enter the student's details below.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="student-form">
        <label>
          Full name *
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Aditi Sharma"
            required
            maxLength="80"
          />
        </label>

        <label>
          Email address *
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="student@example.com"
            required
          />
        </label>

        <div className="form-row">
          <label>
            Age *
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="e.g. 21"
              min="1"
              max="120"
              required
            />
          </label>

          <label>
            Phone
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone number"
            />
          </label>
        </div>

        <label>
          Course *
          <input
            name="course"
            value={formData.course}
            onChange={handleChange}
            placeholder="e.g. M.Sc. Computer Applications"
            required
            maxLength="100"
          />
        </label>

        <div className="form-actions">
          <button className="primary-button" type="submit" disabled={saving}>
            {saving ? "Saving..." : editingStudent ? "Save changes" : "Add student"}
          </button>
          {editingStudent && (
            <button className="secondary-button" type="button" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default StudentForm;

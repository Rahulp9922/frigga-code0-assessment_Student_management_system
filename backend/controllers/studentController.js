const Student = require("../models/Student");

// GET /api/students - Get all students, optionally search by name/email
const getStudents = async (req, res) => {
  try {
    const search = req.query.search || "";
    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
            { course: { $regex: search, $options: "i" } }
          ]
        }
      : {};

    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch students", error: error.message });
  }
};

// GET /api/students/:id - Get one student
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.status(200).json(student);
  } catch (error) {
    res.status(400).json({ message: "Invalid student ID" });
  }
};

// POST /api/students - Create a student
const createStudent = async (req, res) => {
  try {
    const { name, email, age, course, phone } = req.body;
    const student = await Student.create({ name, email, age, course, phone });
    res.status(201).json(student);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "A student with this email already exists" });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: Object.values(error.errors).map((item) => item.message).join(", ")
      });
    }
    res.status(500).json({ message: "Could not create student", error: error.message });
  }
};

// PUT /api/students/:id - Update a student
const updateStudent = async (req, res) => {
  try {
    const { name, email, age, course, phone } = req.body;
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, age, course, phone },
      { new: true, runValidators: true }
    );

    if (!student) return res.status(404).json({ message: "Student not found" });
    res.status(200).json(student);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "A student with this email already exists" });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: Object.values(error.errors).map((item) => item.message).join(", ")
      });
    }
    res.status(400).json({ message: "Could not update student", error: error.message });
  }
};

// DELETE /api/students/:id - Delete a student
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.status(200).json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid student ID" });
  }
};

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
};

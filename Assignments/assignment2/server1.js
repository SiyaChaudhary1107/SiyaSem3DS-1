const express = require("express");
const app = express();
app.use(express.json());

// In-memory data
let students = [];
let nextId = 1;

// POST /students - Add a new student
app.post("/students", (req, res) => {
  const { name, branch, semester, cgpa } = req.body;
  if (!name || !branch || semester === undefined || cgpa === undefined) {
    return res.status(400).json({ error: "name, branch, semester and cgpa are required" });
  }
  const student = { id: nextId++, name, branch, semester, cgpa };
  students.push(student);
  res.status(201).json(student);
});

// GET /students - Retrieve all students
app.get("/students", (req, res) => {
  res.json(students);
});

// PUT /students/:id - Update a student by ID
app.put("/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ error: "Student not found" });

  const { name, branch, semester, cgpa } = req.body;
  if (name !== undefined) student.name = name;
  if (branch !== undefined) student.branch = branch;
  if (semester !== undefined) student.semester = semester;
  if (cgpa !== undefined) student.cgpa = cgpa;

  res.json(student);
});

// DELETE /students/:id - Delete a student by ID
app.delete("/students/:id", (req, res) => {
  const index = students.findIndex((s) => s.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Student not found" });

  const [deleted] = students.splice(index, 1);
  res.json({ message: "Student deleted", student: deleted });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}/students`));
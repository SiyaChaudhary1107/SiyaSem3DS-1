
const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
  { id: 1, name: "Deepak Dhull", branch: "CSE" },
  { id: 2, name: "Riya Sharma", branch: "CSE-DS" },
];

// 1. GET: View all students
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

// 2. POST: Add a new student
app.post("/students", (req, res) => {
  const { name, branch } = req.body;

  if (!name || !branch) {
    return res.status(400).json({ message: "Name and branch are required" });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    branch,
  };

  students.push(newStudent);
  res.status(201).json({
    message: "Student added successfully",
    student: newStudent,
  });
});

// 3. PUT: Update an existing student by ID
app.put("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { name, branch } = req.body;
  if (name) student.name = name;
  if (branch) student.branch = branch;

  res.status(200).json({
    message: "Student updated successfully",
    student,
  });
});

// 4. DELETE: Remove a student by ID
app.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deletedStudent = students.splice(index, 1)[0];
  res.status(200).json({
    message: "Student deleted successfully",
    student: deletedStudent,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

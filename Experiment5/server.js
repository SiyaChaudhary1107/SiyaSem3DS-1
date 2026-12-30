
const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Sample student records
let students = [
    { id: 1, name: "Aman", age: 20, branch: "CSE" },
    { id: 2, name: "Riya", age: 21, branch: "IT" }
];

// GET: Retrieve all students
app.get("/students", (req, res) => {
    res.status(200).json({
        message: "All students retrieved successfully",
        students: students
    });
});

// POST: Add a new student
app.post("/students", (req, res) => {
    const { name, age, branch } = req.body;

    if (!name || !age || !branch) {
        return res.status(400).json({
            message: "Please provide name, age and branch"
        });
    }

    const newStudent = {
        id: students.length + 1,
        name: name,
        age: age,
        branch: branch
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// PUT: Update student by ID
app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, age, branch } = req.body;

    if (name) student.name = name;
    if (age) student.age = age;
    if (branch) student.branch = branch;

    res.status(200).json({
        message: "Student updated successfully",
        student: student
    });
});

// DELETE: Delete student by ID
app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully",
        student: deletedStudent[0]
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

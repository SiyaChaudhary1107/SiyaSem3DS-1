
// Connect to MongoDB
use("studentDB");

// Create students collection
db.createCollection("students");

// Insert sample student records
db.students.insertMany([
    { name: "Aman", age: 20, branch: "CSE" },
    { name: "Riya", age: 21, branch: "IT" },
    { name: "Rahul", age: 19, branch: "ECE" },
    { name: "Priya", age: 22, branch: "CSE" },
    { name: "Karan", age: 20, branch: "IT" }
]);

// Display all students
db.students.find();

// Display students older than 20
db.students.find({ age: { $gt: 20 } });

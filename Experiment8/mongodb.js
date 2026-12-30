
use("studentDB");

// Insert student records
db.students.insertMany([
    { name: "Aman", age: 20, branch: "CSE" },
    { name: "Riya", age: 21, branch: "IT" },
    { name: "Rahul", age: 19, branch: "ECE" },
    { name: "Priya", age: 22, branch: "CSE" },
    { name: "Karan", age: 20, branch: "IT" }
]);

// Display all students
db.students.find();

// Find students older than 20
db.students.find({ age: { $gt: 20 } });

// Update student record
db.students.updateOne(
    { name: "Aman" },
    { $set: { age: 23 } }
);

// Display updated record
db.students.find({ name: "Aman" });

// Delete a student record
db.students.deleteOne({ name: "Karan" });

// Display final records
db.students.find();


const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

let books = [
    { bookId: 101, title: "C Programming", author: "Dennis Ritchie", category: "Programming" },
    { bookId: 102, title: "Wings of Fire", author: "APJ Abdul Kalam", category: "Biography" },
    { bookId: 103, title: "The Alchemist", author: "Paulo Coelho", category: "Fiction" }
];

app.get("/books", (req, res) => {
    res.json(books);
});

app.post("/books", (req, res) => {
    let book = req.body;

    if (!book.bookId || !book.title || !book.author || !book.category)
        return res.status(400).json({ message: "Enter all details" });

    if (books.find(b => b.bookId == book.bookId))
        return res.status(400).json({ message: "Book ID already exists" });

    books.push(book);
    res.json({ message: "Book added successfully" });
});

app.put("/books/:id", (req, res) => {
    let index = books.findIndex(b => b.bookId == req.params.id);

    if (index === -1)
        return res.status(404).json({ message: "Book not found" });

    books[index] = req.body;
    res.json({ message: "Book updated successfully" });
});

app.delete("/books/:id", (req, res) => {
    let index = books.findIndex(b => b.bookId == req.params.id);

    if (index === -1)
        return res.status(404).json({ message: "Book not found" });

    books.splice(index, 1);
    res.json({ message: "Book deleted successfully" });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

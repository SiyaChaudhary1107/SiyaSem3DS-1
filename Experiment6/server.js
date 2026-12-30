
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Home route
app.get("/", (req, res) => {
    fs.readFile(path.join(__dirname, "public", "index.html"), "utf8", (err, data) => {
        if (err) {
            return res.status(500).send("Error loading Home Page");
        }
        res.send(data);
    });
});

// About route
app.get("/about", (req, res) => {
    fs.readFile(path.join(__dirname, "public", "about.html"), "utf8", (err, data) => {
        if (err) {
            return res.status(500).send("Error loading About Page");
        }
        res.send(data);
    });
});

// Contact route
app.get("/contact", (req, res) => {
    fs.readFile(path.join(__dirname, "public", "contact.html"), "utf8", (err, data) => {
        if (err) {
            return res.status(500).send("Error loading Contact Page");
        }
        res.send(data);
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

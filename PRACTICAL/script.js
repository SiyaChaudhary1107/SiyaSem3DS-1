
let selectedId = null;

// Display books
async function displayBooks() {
    let response = await fetch("/books");
    let books = await response.json();

    let data = "";

    books.forEach(book => {
        data += `
        <tr>
            <td>${book.bookId}</td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.category}</td>
            <td>
                <button onclick="editBook(${book.bookId})">Edit</button>
                <button class="delete" onclick="deleteBook(${book.bookId})">Delete</button>
            </td>
        </tr>`;
    });

    document.getElementById("bookList").innerHTML = data;
}

// Get form data
function getBook() {
    return {
        bookId: Number(document.getElementById("bookId").value),
        title: document.getElementById("title").value.trim(),
        author: document.getElementById("author").value.trim(),
        category: document.getElementById("category").value.trim()
    };
}

// Add book
async function addBook() {
    let book = getBook();

    if (!book.bookId || !book.title || !book.author || !book.category) {
        alert("Please enter all details");
        return;
    }

    let response = await fetch("/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book)
    });

    let result = await response.json();
    alert(result.message);

    if (response.ok) {
        clearForm();
        displayBooks();
    }
}

// Edit book
async function editBook(id) {
    let response = await fetch("/books/" + id);
    let book = await response.json();

    document.getElementById("bookId").value = book.bookId;
    document.getElementById("title").value = book.title;
    document.getElementById("author").value = book.author;
    document.getElementById("category").value = book.category;

    selectedId = id;
}

// Update book
async function updateBook() {
    if (selectedId === null) {
        alert("Select a book first");
        return;
    }

    let book = getBook();

    let response = await fetch("/books/" + selectedId, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book)
    });

    let result = await response.json();
    alert(result.message);

    if (response.ok) {
        clearForm();
        displayBooks();
    }
}

// Delete book
async function deleteBook(id) {
    if (confirm("Delete this book?")) {
        let response = await fetch("/books/" + id, {
            method: "DELETE"
        });

        let result = await response.json();
        alert(result.message);

        clearForm();
        displayBooks();
    }
}

// Clear form
function clearForm() {
    document.getElementById("bookId").value = "";
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("category").value = "";
    selectedId = null;
}

// Load books
displayBooks();

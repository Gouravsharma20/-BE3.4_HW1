const express = require("express")

const app = express()

app.use(express.json());

const books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925 },
  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 },
  { id: 3, title: '1984', author: 'George Orwell', year: 1949 }
];

const todos = [
  { id: 1, title: 'Water the plants', day: 'Saturday' },
  { id: 2, title: 'Go for a walk', day: 'Sunday' }
];

app.get("/", (req, res) => {
    res.send("Hello, From Express Server.")
})

app.get("/todos", (req, res) => {
    res.json(todos)
})

app.post("/todos/:id", (req, res) => {
    const toDoId = parseInt(req.params.id)
    const updatedData = req.body
    const toDoUpdate = todos.find((todo) => todo.id === toDoId)

    if (!toDoUpdate) {
        return res.status(404).json({ error: "Todo does not exist" })
    }
    if (!updatedData.title || !updatedData.day) {
        return res.status(400).json({ error: "title and day are required" })
    }
    Object.assign(toDoUpdate, updatedData)
    res.status(200).json({ message: "Todo updated successfully", toDoUpdate })
})

app.get("/books", (req, res) => {
    res.json(books)
})

app.post("/books/:id", (req, res) => {
    const bookId = parseInt(req.params.id)
    const updatedBookData = req.body
    const bookToUpdate = books.find((book) => book.id === bookId)

    if (!bookToUpdate) {
        return res.status(404).json({ error: "Book not found" })
    }
    if (!updatedBookData.title || !updatedBookData.author || !updatedBookData.year) {
        return res.status(400).json({ error: "title, author and year are required" })
    }
    Object.assign(bookToUpdate, updatedBookData)
    res.status(200).json({ message: "Book updated successfully", book: bookToUpdate })
})

const PORT = 6699

app.listen(PORT, () => {
    console.log(`Server is running on Port ${PORT}`)
})
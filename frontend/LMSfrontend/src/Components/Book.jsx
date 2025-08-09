import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Container, CircularProgress, Typography, Button, Box, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Alert
} from "@mui/material";

const Book = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [open, setOpen] = useState(false);
  const [newBook, setNewBook] = useState({
    title: "",
    description: "",
    publicationYear: "",
    authorId: "",
    categoryId: ""
  });
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch books
  useEffect(() => {
    axios.get("https://localhost:7278/api/Books")
      .then((response) => {
        setBooks(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setNewBook({ ...newBook, [name]: value });
  };

  const handleSubmit = async () => {
    const { title, description, publicationYear, authorId, categoryId } = newBook;
    if (!title || !description || !publicationYear || !authorId || !categoryId) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      await axios.post("https://localhost:7278/api/Books", newBook);
      setSuccessMessage("Book added successfully!");
      setBooks([...books, newBook]);
      setNewBook({ title: "", description: "", publicationYear: "", authorId: "", categoryId: "" });
      setOpen(false);

      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      alert("Error adding book: " + err.message);
    }
  };

  return (
    <Container sx={{ marginTop: 4 }}>
      {successMessage && <Alert severity="success" sx={{ marginBottom: 2 }}>{successMessage}</Alert>}

      <Box sx={{ marginBottom: 3, display: "flex", justifyContent: "flex-end" }}>
        <Button variant="contained" sx={{ backgroundColor: "#1976d2" }} onClick={() => setOpen(true)}>
          Add Book
        </Button>
      </Box>

      {/* Add Book Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: "bold" }}>Add a New Book</DialogTitle>
        <DialogContent>
          {["title", "description", "publicationYear", "authorId", "categoryId"].map((field) => (
            <TextField
              key={field}
              label={field.replace(/([A-Z])/g, " $1").replace(/^./, str => str.toUpperCase())}
              name={field}
              variant="outlined"
              type={field.includes("Year") || field.includes("Id") ? "number" : "text"}
              value={newBook[field]}
              onChange={handleInputChange}
              fullWidth
              sx={{ marginBottom: 2 }}
            />
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} sx={{ color: "gray" }}>Cancel</Button>
          <Button variant="contained" sx={{ backgroundColor: "#1976d2" }} onClick={handleSubmit}>
            Submit
          </Button>
        </DialogActions>
      </Dialog>

      {/* Books Table */}
      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", marginTop: 5 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Typography color="error" align="center">{error}</Typography>
      ) : (
        <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                <TableCell><strong>ID</strong></TableCell>
                <TableCell><strong>Title</strong></TableCell>
                <TableCell><strong>Description</strong></TableCell>
                <TableCell><strong>Publication Year</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {books.map((book) => (
                <TableRow key={book.id} hover>
                  <TableCell>{book.id}</TableCell>
                  <TableCell>{book.title}</TableCell>
                  <TableCell>{book.description}</TableCell>
                  <TableCell>{book.publicationYear}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default Book;

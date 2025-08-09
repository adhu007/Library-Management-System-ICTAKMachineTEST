import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Container, CircularProgress, Typography, Button, Box, TextField, Alert, Stack
} from "@mui/material";

const Author = () => {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newAuthor, setNewAuthor] = useState({ name: "", bio: "" });
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch authors
  useEffect(() => {
    axios.get("https://localhost:7278/api/Authors")
      .then(res => {
        setAuthors(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || "Failed to fetch authors");
        setLoading(false);
      });
  }, []);

  // Handle input change
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setNewAuthor({ ...newAuthor, [name]: value });
  };

  // Submit new author
  const handleSubmit = async () => {
    if (!newAuthor.name || !newAuthor.bio) {
      alert("Please enter both Name and Bio.");
      return;
    }

    try {
      const res = await axios.post("https://localhost:7278/api/Authors", newAuthor);
      setAuthors([...authors, res.data]);
      setShowForm(false);
      setNewAuthor({ name: "", bio: "" });

      setSuccessMessage("Author added successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      alert("Error adding author: " + (err.response?.data || err.message));
    }
  };

  return (
    <Container sx={{ marginTop: 4 }}>
      {/* Alerts */}
      {successMessage && <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {/* Add Author Button */}
      <Box sx={{ mb: 2, display: "flex", justifyContent: "flex-start" }}>
        <Button variant="contained" color="primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "Add Author"}
        </Button>
      </Box>

      {/* Form */}
      {showForm && (
        <Paper sx={{ p: 2, mb: 3 }}>
          <Stack spacing={2} direction={{ xs: "column", sm: "row" }}>
            <TextField
              label="Name"
              name="name"
              variant="outlined"
              value={newAuthor.name}
              onChange={handleInputChange}
              fullWidth
            />
            <TextField
              label="Bio"
              name="bio"
              variant="outlined"
              value={newAuthor.bio}
              onChange={handleInputChange}
              fullWidth
            />
            <Button variant="contained" color="success" onClick={handleSubmit}>
              Submit
            </Button>
          </Stack>
        </Paper>
      )}

      {/* Author Table */}
      {loading ? (
        <Box display="flex" justifyContent="center" mt={4}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ boxShadow: 3 }}>
          <Table>
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                <TableCell><strong>ID</strong></TableCell>
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Bio</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {authors.map((author) => (
                <TableRow key={author.id} hover>
                  <TableCell>{author.id}</TableCell>
                  <TableCell>{author.name}</TableCell>
                  <TableCell>{author.bio}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default Author;

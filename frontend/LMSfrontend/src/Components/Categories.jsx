import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Container, CircularProgress, Typography, Button, Box, TextField, Alert, Stack
} from "@mui/material";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [newCategory, setNewCategory] = useState({ name: "" });
  const [successMessage, setSuccessMessage] = useState("");

  // Fetch categories
  useEffect(() => {
    axios.get("https://localhost:7278/api/Categories")
      .then(res => {
        setCategories(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || "Failed to fetch categories");
        setLoading(false);
      });
  }, []);

  // Handle input change
  const handleInputChange = (event) => {
    setNewCategory({ ...newCategory, name: event.target.value });
  };

  // Submit new category
  const handleSubmit = async () => {
    if (!newCategory.name.trim()) {
      alert("Please enter a category name.");
      return;
    }

    try {
      const res = await axios.post("https://localhost:7278/api/Categories", newCategory);
      setCategories([...categories, res.data]);
      setShowForm(false);
      setNewCategory({ name: "" });

      setSuccessMessage("Category added successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      alert("Error adding category: " + (err.response?.data || err.message));
    }
  };

  return (
    <Container sx={{ marginTop: 4 }}>
      {/* Alerts */}
      {successMessage && <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {/* Add Category Button */}
      <Box sx={{ mb: 2, display: "flex", justifyContent: "flex-start" }}>
        <Button variant="contained" color="primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "Add Category"}
        </Button>
      </Box>

      {/* Form */}
      {showForm && (
        <Paper sx={{ p: 2, mb: 3 }}>
          <Stack spacing={2} direction={{ xs: "column", sm: "row" }}>
            <TextField
              label="Category Name"
              variant="outlined"
              value={newCategory.name}
              onChange={handleInputChange}
              fullWidth
            />
            <Button variant="contained" color="success" onClick={handleSubmit}>
              Submit
            </Button>
          </Stack>
        </Paper>
      )}

      {/* Categories Table */}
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
              </TableRow>
            </TableHead>
            <TableBody>
              {categories.map((category) => (
                <TableRow key={category.id} hover>
                  <TableCell>{category.id}</TableCell>
                  <TableCell>{category.name}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default Categories;

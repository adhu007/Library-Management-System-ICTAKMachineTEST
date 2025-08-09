import React from "react";
import { Container, Typography, Box, Button, Paper } from "@mui/material";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <Container maxWidth="md" sx={{ mt: 8 }}>
      <Paper
        elevation={4}
        sx={{
          p: 5,
          textAlign: "center",
          borderRadius: 4,
          background: "linear-gradient(135deg, #f0f0f0, #d6e4f0)",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            mb: 2,
            color: "#2c3e50",
          }}
        >
          Welcome to LMS Platform
        </Typography>
        <Typography
          variant="h6"
          sx={{
            mb: 4,
            color: "#555",
          }}
        >
          Manage your books, authors, and categories with ease.
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
          <Button
            variant="contained"
            size="medium"
            component={Link}
            to="/home"
            sx={{
              backgroundColor: "#1976d2",
              "&:hover": { backgroundColor: "#125ca1" },
              borderRadius: 3,
            }}
          >
            Get Started
          </Button>
          <Button
            variant="outlined"
            size="large"
            component={Link}
            to="/book"
            sx={{
              borderColor: "#1976d2",
              color: "#1976d2",
              "&:hover": {
                backgroundColor: "#e3f2fd",
                borderColor: "#125ca1",
              },
              borderRadius: 3,
            }}
          >
            View Books
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Home;

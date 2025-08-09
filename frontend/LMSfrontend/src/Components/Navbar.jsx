import { AppBar, Box, Button, IconButton, Toolbar, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div>
        <Box sx={{ flexGrow: 1 }}>
          <AppBar 
  position="static" 
  sx={{ 
    backgroundColor: "#D3d3d3", 
    boxShadow: "none",
    paddingX: 2 
  }}
>
  <Toolbar sx={{ flexDirection: "column", alignItems: "flex-start" }}>
    <Typography 
      variant="h2" 
      sx={{ color: "#000", fontWeight: "bold", marginBottom: 1 }}
    >
      Library Management System
    </Typography>

    <Box>
      <Link to="/">
        <Button sx={{ color: "#000", "&:hover": { backgroundColor: "#ccc" } }}>Home</Button>
      </Link>
      <Link to="/book">
        <Button sx={{ color: "#000" }}>Books</Button>
      </Link>
      <Link to="/author">
        <Button sx={{ color: "#000" }}>Authors</Button>
      </Link>
      <Link to="/categories">
        <Button sx={{ color: "#000" }}>Categories</Button>
      </Link>
    </Box>
  </Toolbar>
</AppBar>

          
        </Box>
      </div>
    </nav>
  );
}

export default Navbar;
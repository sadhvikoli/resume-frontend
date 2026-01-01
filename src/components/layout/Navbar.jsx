import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const navItem = (to, label) => (
    <Button
      component={Link}
      to={to}
      sx={{
        fontFamily: "monospace",
        color: "#c9d1d9",
        textTransform: "none",
        opacity: location.pathname === to ? 1 : 0.7,
        "&:hover": {
          opacity: 1,
          backgroundColor: "#161b22",
        },
      }}
    >
      {label}
    </Button>
  );

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "#0d1117",           // GitHub dark
        color: "#c9d1d9",
        borderBottom: "1px solid #30363d",
      }}
    >
      <Toolbar sx={{ maxWidth: "md", mx: "auto", width: "100%" }}>
        {/* Brand */}
        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            fontFamily: "monospace",
            fontWeight: 600,
            color: "#c9d1d9",
          }}
        >
          Sadhvi Koli
        </Typography>

        {/* Nav links */}
        <Box sx={{ display: "flex", gap: 1 }}>
          {navItem("/", "Home")}
          {navItem("/resume", "Resume")}
          {navItem("/contact", "Contact")}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

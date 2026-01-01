import { Box, Container, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import AdminTabs from "../components/admin/AdminTabs";
import { logout } from "../utils/auth";

export default function Admin() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();                // 🔐 clear token
    navigate("/admin/login"); // 🚪 redirect
  };

  return (
    <Box
      sx={{
        bgcolor: "#0d1117",
        minHeight: "100vh",
        color: "#c9d1d9",
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            mb: 3,
          }}
        >
          <Typography variant="h4" sx={{ fontFamily: "monospace" }}>
            Admin Panel
          </Typography>

          <Button onClick={handleLogout} variant="outlined" color="error">
            Logout
          </Button>
        </Box>

        <AdminTabs />
      </Container>
    </Box>
  );
}

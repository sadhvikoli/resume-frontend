import { Typography, Box } from "@mui/material";

export default function SectionTitle({ title }) {
  return (
    <Box sx={{ mt: 6, mb: 3 }}>
      <Typography
        variant="h5"
        sx={{
          fontFamily: "monospace",
          fontWeight: 600,
          mb: 1,
        }}
      >
        {title}
      </Typography>

      {/* Custom divider */}
      <Box
        sx={{
          height: "2px",
          width: "60px",
          bgcolor: "divider",
        }}
      />
    </Box>
  );
}

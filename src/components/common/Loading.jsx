import { Box, CircularProgress, Typography } from "@mui/material";

export default function Loading() {
  return (
    <Box
      sx={{
        mt: 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 2,
      }}
    >
      <CircularProgress size={32} />
      <Typography
        variant="caption"
        sx={{ fontFamily: "monospace", color: "text.secondary" }}
      >
        loading data…
      </Typography>
    </Box>
  );
}

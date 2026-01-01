import {
  Modal,
  Box,
  Typography,
  IconButton,
  Backdrop,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function CertificateModal({ cert, open, onClose }) {
  if (!cert) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      BackdropComponent={Backdrop}
      BackdropProps={{
        sx: {
          backgroundColor: "rgba(13,17,23,0.6)",
          backdropFilter: "blur(2px)",
        },
      }}
    >
      <Box
        sx={{
          maxWidth: "80%",
          m: "4% auto",
          bgcolor: "#0d1117",
          border: "1px solid #30363d",
          borderRadius: 2,
          color: "#c9d1d9",
          fontFamily: "monospace",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <Box
          sx={{
            px: 2,
            py: 1,
            borderBottom: "1px solid #30363d",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography sx={{ color: "#58a6ff" }}>
            ~/certifications/{cert.title}
          </Typography>

          <IconButton onClick={onClose} size="small">
            <CloseIcon sx={{ color: "#8b949e" }} />
          </IconButton>
        </Box>

        {/* Image */}
        <Box
          component="img"
          src={cert.imageUrl}
          alt={cert.title}
          sx={{
            width: "100%",
            maxHeight: "80vh",
            objectFit: "contain",
            bgcolor: "#0d1117",
          }}
        />
      </Box>
    </Modal>
  );
}

import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";
import { useState } from "react";
import CertificateModal from "../modals/CertificateModal";

export default function Certifications({ certifications }) {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 3,
        }}
      >
        {certifications.map((c, i) => (
          <Card
            key={i}
            onClick={() => setSelectedCert(c)}
            sx={{
              cursor: "pointer",
              borderRadius: 2,
              backgroundColor: "#161b22", // card surface
              border: "1px solid #30363d",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-6px)",
                boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
              },
            }}
          >
            <CardContent>
              {/* Title */}
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "monospace",
                  fontWeight: 600,
                  color: "#c9d1d9",
                }}
              >
                {c.title}
              </Typography>

              {/* Platform + Year */}
              <Box
                sx={{
                  mt: 1,
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ color: "#8b949e" }}
                >
                  {c.platform}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{ color: "#8b949e" }}
                >
                  {c.year}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Modal */}
      <CertificateModal
        cert={selectedCert}
        open={Boolean(selectedCert)}
        onClose={() => setSelectedCert(null)}
      />
    </>
  );
}

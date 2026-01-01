import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
} from "@mui/material";
import { useState } from "react";
import ProjectModal from "../modals/ProjectModal";

export default function Projects({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 3,
        }}
      >
        {projects.map((p, i) => (
          <Card
            key={i}
            onClick={() => setSelectedProject(p)}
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
                {p.title}
              </Typography>

              {/* Short description */}
              <Typography
                variant="body2"
                sx={{
                  mt: 1,
                  color: "#8b949e",
                }}
              >
                {p.shortDesc}
              </Typography>

              {/* Tech stack */}
              <Box
                sx={{
                  mt: 2,
                  display: "flex",
                  gap: 0.5,
                  flexWrap: "wrap",
                }}
              >
                {p.tech.map((t, idx) => (
                  <Chip
                    key={idx}
                    label={t}
                    size="small"
                    sx={{
                      fontFamily: "monospace",
                      bgcolor: "#21262d",
                      color: "#c9d1d9",
                      border: "1px solid #30363d",
                    }}
                  />
                ))}
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Modal */}
      <ProjectModal
        project={selectedProject}
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

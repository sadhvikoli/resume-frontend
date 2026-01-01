import {
  Modal,
  Box,
  Typography,
  Chip,
  Divider,
  IconButton,
  Tooltip,
  Backdrop,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LaunchIcon from "@mui/icons-material/Launch";
import CloseIcon from "@mui/icons-material/Close";

export default function ProjectModal({ project, open, onClose }) {
  if (!project) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      BackdropComponent={Backdrop}
      BackdropProps={{
        sx: {
          backgroundColor: "rgba(13,17,23,0.6)",
          backdropFilter: "blur(4px)",
        },
      }}
    >
      <Box
        sx={{
          maxWidth: 720,
          m: "6% auto",
          bgcolor: "#0d1117", // GitHub dark
          color: "#c9d1d9",
          borderRadius: 2,
          border: "1px solid #30363d",
          boxShadow: "0 0 0 1px #0d1117, 0 10px 30px rgba(0,0,0,0.6)",
          fontFamily: "monospace",
          position: "relative",
        }}
      >
        {/* Top bar (terminal style) */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2,
            py: 1,
            borderBottom: "1px solid #30363d",
          }}
        >
          <Typography sx={{ color: "#58a6ff" }}>
            ~/projects/{project.title}
          </Typography>

          <IconButton onClick={onClose} size="small">
            <CloseIcon sx={{ color: "#8b949e" }} />
          </IconButton>
        </Box>

        {/* Content */}
        <Box sx={{ p: 4 }}>
          {/* Title */}
          <Typography
            variant="h6"
            sx={{ color: "#58a6ff", mb: 1 }}
          >
            {project.title}
          </Typography>

          {/* Description */}
          <Typography sx={{ mb: 2 }}>
            {project.description}
          </Typography>

          {/* Bullet points */}
          {project.points?.length > 0 && (
            <>
              <Divider sx={{ borderColor: "#30363d", mb: 2 }} />
              <Box component="ul" sx={{ pl: 3, mb: 3 }}>
                {project.points.map((p, i) => (
                  <Typography
                    component="li"
                    key={i}
                    sx={{ mb: 1 }}
                  >
                    {p}
                  </Typography>
                ))}
              </Box>
            </>
          )}

          {/* Tech stack */}
          <Box
            sx={{
              display: "flex",
              gap: 1,
              flexWrap: "wrap",
              mb: 3,
            }}
          >
            {project.tech.map((t, i) => (
              <Chip
                key={i}
                label={t}
                size="small"
                sx={{
                  bgcolor: "#161b22",
                  color: "#58a6ff",
                  border: "1px solid #30363d",
                  fontFamily: "monospace",
                }}
              />
            ))}
          </Box>

          {/* Links */}
          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: "flex-end",
            }}
          >
            {project.githubUrl && (
              <Tooltip title="GitHub Repository">
                <IconButton
                  href={project.githubUrl}
                  target="_blank"
                  sx={{
                    border: "1px solid #30363d",
                    color: "#c9d1d9",
                  }}
                >
                  <GitHubIcon />
                </IconButton>
              </Tooltip>
            )}

            {project.liveUrl && (
              <Tooltip title="Live Demo">
                <IconButton
                  href={project.liveUrl}
                  target="_blank"
                  sx={{
                    border: "1px solid #30363d",
                    color: "#c9d1d9",
                  }}
                >
                  <LaunchIcon />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        </Box>
      </Box>
    </Modal>
  );
}

import {
  Box,
  Typography,
  LinearProgress,
  Card,
  CardContent,
} from "@mui/material";

export function Skills({ skills }) {
  return skills.map((group, i) => (
    <Box key={i} sx={{ mb: 4 }}>
      {/* Category title */}
      <Typography
        variant="h6"
        sx={{
          mb: 2,
          fontFamily: "monospace",
          fontWeight: 600,
          color: "#c9d1d9", // primary text
        }}
      >
        {group.category}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 3,
        }}
      >
        {group.items.map((skill, idx) => (
          <Card
            key={idx}
            sx={{
              cursor: "default",
              position: "relative",
              overflow: "hidden",
              borderRadius: 2,
              backgroundColor: "#161b22", // 👈 card surface
              border: "1px solid #30363d",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
              },
            }}
          >
            <CardContent>
              {/* Skill name + % */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mb: 1,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: "monospace",
                    fontWeight: 600,
                    color: "#c9d1d9",
                  }}
                >
                  {skill.name}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontFamily: "monospace",
                    color: "#8b949e",
                  }}
                >
                  {skill.level}%
                </Typography>
              </Box>

              {/* Progress bar */}
              <LinearProgress
                variant="determinate"
                value={skill.level}
                sx={{
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: "#21262d",
                  "& .MuiLinearProgress-bar": {
                    backgroundColor: "#58a6ff", // GitHub accent
                  },
                }}
              />
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  ));
}

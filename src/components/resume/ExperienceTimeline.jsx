import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
} from "@mui/lab";
import { Typography, Box, Collapse } from "@mui/material";
import { useState } from "react";

export default function ExperienceTimeline({ experience }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <Timeline
      sx={{
        m: 0,
        p: 0,
        "& .MuiTimelineItem-root:before": {
          flex: 0,
          padding: 0,
        },
      }}
    >
      {experience.map((e, i) => {
        const isOpen = openIndex === i;

        return (
          <TimelineItem key={i}>
            {/* Timeline left */}
            <TimelineSeparator>
              <TimelineDot
                onClick={() => setOpenIndex(isOpen ? null : i)}
                sx={{
                  cursor: "pointer",
                  bgcolor: "#0d1117",          // page bg
                  border: "2px solid #30363d",
                }}
              />
              <TimelineConnector sx={{ bgcolor: "#30363d" }} />
            </TimelineSeparator>

            {/* Content */}
            <TimelineContent sx={{ pl: 2 }}>
              <Box
                onClick={() => setOpenIndex(isOpen ? null : i)}
                sx={{
                  cursor: "pointer",
                  borderRadius: 2,
                  p: 2,
                  backgroundColor: "#161b22", // card surface
                  border: "1px solid #30363d",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
                  },
                }}
              >
                {/* Row 1: Role + Duration */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 0.5,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "monospace",
                      fontWeight: 600,
                      color: "#c9d1d9",
                    }}
                  >
                    {e.role}
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{
                      fontFamily: "monospace",
                      color: "#8b949e",
                    }}
                  >
                    {e.duration}
                  </Typography>
                </Box>

                {/* Company */}
                <Typography
                  sx={{
                    fontFamily: "monospace",
                    color: "#8b949e",
                    mb: isOpen ? 1 : 0,
                  }}
                >
                  {e.company}
                </Typography>

                {/* Expandable description */}
                <Collapse in={isOpen}>
                  {e.description && (
                    <>
                      {/* Main line */}
                      <Typography
                        sx={{
                          mt: 1,
                          color: "#c9d1d9",
                        }}
                      >
                        {e.description.main}
                      </Typography>

                      {/* Bullet points */}
                      {e.description.points?.length > 0 && (
                        <Box
                          component="ul"
                          sx={{
                            pl: 3,
                            mt: 1,
                            mb: 0,
                          }}
                        >
                          {e.description.points.map((point, idx) => (
                            <Typography
                              component="li"
                              key={idx}
                              sx={{
                                mb: 0.5,
                                color: "#c9d1d9",
                              }}
                            >
                              {point}
                            </Typography>
                          ))}
                        </Box>
                      )}
                    </>
                  )}
                </Collapse>
              </Box>
            </TimelineContent>
          </TimelineItem>
        );
      })}
    </Timeline>
  );
}

import { Box, Typography, Button } from "@mui/material";
import { useState } from "react";
import useResumeData from "../../../hooks/useResumeData";
import { fetchResume } from "../../../api/resumeApi";
import ProjectForm from "../forms/ProjectForm";

export default function ProjectsList() {
  const { data, loading } = useResumeData();
  const [selected, setSelected] = useState(null);
  const [items, setItems] = useState([]);

  // hydrate local list once
  if (!loading && items.length === 0) {
    setItems(data.projects);
  }

  if (loading) return null;

  const reload = async () => {
    const resume = await fetchResume();
    setItems(resume.projects);
  };

  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
      {/* LIST */}
      <Box>
        <Typography sx={{ mb: 2 }}>Projects</Typography>

        {items.map((p) => (
          <Box
            key={p.id}
            sx={{
              p: 2,
              border: "1px solid #30363d",
              mb: 1,
              cursor: "pointer",
              backgroundColor:
                selected?.id === p.id ? "#161b22" : "transparent",
            }}
            onClick={() => setSelected(p)}
          >
            <strong>{p.title}</strong>

            {p.shortDesc && (
              <Typography sx={{ fontSize: "0.85rem", color: "#8b949e" }}>
                {p.shortDesc}
              </Typography>
            )}
          </Box>
        ))}

        <Button onClick={() => setSelected(null)}>Add Project</Button>
      </Box>

      {/* FORM */}
      <ProjectForm
        key={selected?.id ?? "new"}
        data={selected}
        onSaved={async () => {
          setSelected(null);
          await reload(); // ✅ refetch like certifications
        }}
      />
    </Box>
  );
}

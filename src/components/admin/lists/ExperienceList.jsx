import { Box, Typography, Button } from "@mui/material";
import { useState, useEffect } from "react";
import useResumeData from "../../../hooks/useResumeData";
import { fetchResume } from "../../../api/resumeApi";
import ExperienceForm from "../forms/ExperienceForm";

export default function ExperienceList() {
  const { data, loading } = useResumeData();
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);

  // initial fill
  useEffect(() => {
    if (data?.experience) {
      setItems(data.experience);
    }
  }, [data]);

  if (loading) return null;

  // 🔁 reload after save / delete
  const reloadExperience = async () => {
    const resume = await fetchResume();
    setItems(resume.experience || []);
  };

  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
      {/* LIST */}
      <Box>
        <Typography sx={{ mb: 2 }}>Experience</Typography>

        {items.map((e) => (
          <Box
            key={e.id}
            sx={{
              p: 2,
              border: "1px solid #30363d",
              mb: 1,
              cursor: "pointer",
              backgroundColor:
                selected?.id === e.id ? "#161b22" : "transparent",
            }}
            onClick={() => setSelected(e)}
          >
            <strong>{e.role}</strong>
            <Typography sx={{ fontSize: "0.85rem", color: "#8b949e" }}>
              {e.company} — {e.duration}
            </Typography>
          </Box>
        ))}

        <Button onClick={() => setSelected(null)}>Add New</Button>
      </Box>

      {/* FORM */}
      <ExperienceForm
        key={selected?.id ?? "new"}
        data={selected}
        onSaved={async () => {
          await reloadExperience(); // ✅ real refresh
          setSelected(null);
        }}
      />
    </Box>
  );
}

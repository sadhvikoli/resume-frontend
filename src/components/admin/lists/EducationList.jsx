import { Box, Typography, Button } from "@mui/material";
import { useState, useEffect } from "react";
import useResumeData from "../../../hooks/useResumeData";
import { fetchResume } from "../../../api/resumeApi";
import EducationForm from "../forms/EducationForm";

export default function EducationList() {
  const { data, loading } = useResumeData();
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);

  // fill once from resume hook
  useEffect(() => {
    if (data?.education) {
      setItems(data.education);
    }
  }, [data]);

  if (loading) return null;

  // 🔁 manual refresh (same pattern as Certifications fix)
  const reloadEducation = async () => {
    const resume = await fetchResume();
    setItems(resume.education || []);
  };

  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
      <Box>
        <Typography sx={{ mb: 2 }}>Education</Typography>

        {items.map((e) => (
          <Box
            key={e.id}
            sx={{
              p: 2,
              mb: 1,
              border: "1px solid #30363d",
              cursor: "pointer",
              backgroundColor:
                selected?.id === e.id ? "#161b22" : "transparent",
            }}
            onClick={() => setSelected(e)}
          >
            <strong>{e.degree}</strong>
            <Typography sx={{ fontSize: "0.85rem", color: "#8b949e" }}>
              {e.institution} — {e.year}
            </Typography>
          </Box>
        ))}

        <Button onClick={() => setSelected(null)}>Add New</Button>
      </Box>

      <EducationForm
        key={selected?.id ?? "new"}
        data={selected}
        onSaved={async () => {
          await reloadEducation(); // ✅ this is the missing piece
          setSelected(null);
        }}
      />
    </Box>
  );
}

import { Box, Typography, Button } from "@mui/material";
import { useState } from "react";
import useResumeData from "../../../hooks/useResumeData";
import { fetchResume } from "../../../api/resumeApi";
import SkillForm from "../forms/SkillForm";

export default function SkillsList() {
  const { data, loading } = useResumeData();
  const [selected, setSelected] = useState(null);
  const [items, setItems] = useState([]);

  // hydrate local list once
  if (!loading && items.length === 0) {
    setItems(data.skills);
  }

  if (loading) return null;

  const reload = async () => {
    const resume = await fetchResume();
    setItems(resume.skills);
  };

  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
      {/* LIST */}
      <Box>
        <Typography sx={{ mb: 2 }}>Skills</Typography>

        {items.map((s) => (
          <Box
            key={s.id}
            sx={{
              p: 2,
              border: "1px solid #30363d",
              mb: 1,
              cursor: "pointer",
              backgroundColor:
                selected?.id === s.id ? "#161b22" : "transparent",
            }}
            onClick={() => setSelected(s)}
          >
            <strong>{s.category}</strong>
            <Typography sx={{ fontSize: "0.85rem", color: "#8b949e" }}>
              {s.items?.length || 0} skills
            </Typography>
          </Box>
        ))}

        <Button onClick={() => setSelected(null)}>Add Category</Button>
      </Box>

      {/* FORM */}
      <SkillForm
        key={selected?.id ?? "new"}
        data={selected}
        onSaved={async () => {
          setSelected(null);
          await reload(); // ✅ refetch like everything else
        }}
      />
    </Box>
  );
}

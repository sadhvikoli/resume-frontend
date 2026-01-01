import { Box, Typography, Button } from "@mui/material";
import { useState } from "react";
import useResumeData from "../../../hooks/useResumeData";
import { fetchResume } from "../../../api/resumeApi";
import CertificationForm from "../forms/CertificationForm";

export default function CertificationsList() {
  const { data, loading } = useResumeData();
  const [selected, setSelected] = useState(null);
  const [items, setItems] = useState([]);

  // hydrate local list once
  if (!loading && items.length === 0) {
    setItems(data.certifications);
  }

  if (loading) return null;

  const reload = async () => {
    const resume = await fetchResume();
    setItems(resume.certifications);
  };

  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3 }}>
      <Box>
        <Typography sx={{ mb: 2 }}>Certifications</Typography>

        {items.map((c) => (
          <Box
            key={c.id}
            sx={{
              p: 2,
              border: "1px solid #30363d",
              mb: 1,
              cursor: "pointer",
              backgroundColor:
                selected?.id === c.id ? "#161b22" : "transparent",
            }}
            onClick={() => setSelected(c)}
          >
            {c.title}
          </Box>
        ))}

        <Button onClick={() => setSelected(null)}>Add Certificate</Button>
      </Box>

      <CertificationForm
        key={selected?.id ?? "new"}
        data={selected}
        onSaved={async () => {
          setSelected(null);
          await reload(); // ✅ just refetch
        }}
      />
    </Box>
  );
}

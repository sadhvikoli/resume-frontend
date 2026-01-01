import { Box, TextField, Button } from "@mui/material";
import { useState, useEffect } from "react";
import { saveEducation } from "../../../api/education";

export default function EducationForm({ data, onSaved }) {
  const [form, setForm] = useState({
    degree: "",
    institution: "",
    year: "",
    points: "",
  });

  // 👇 track touched fields
  const [touched, setTouched] = useState({
    degree: false,
    institution: false,
    year: false,
  });

  useEffect(() => {
    if (data) {
      setForm({
        degree: data.degree || "",
        institution: data.institution || "",
        year: data.year || "",
        points: data.description?.points?.join("\n") || "",
      });
      setTouched({ degree: false, institution: false, year: false });
    }
  }, [data]);

  const isValid =
    form.degree.trim() &&
    form.institution.trim() &&
    form.year.trim();

  const handleChange = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
  };

  const handleBlur = (key) => () => {
    setTouched({ ...touched, [key]: true });
  };

  const handleSave = async () => {
    if (!isValid) return;

    await saveEducation({
      action: data ? "UPDATE" : "ADD",
      id: data?.id,
      degree: form.degree,
      institution: form.institution,
      year: form.year,
      points: form.points
        ? form.points.split("\n").filter(Boolean)
        : [],
    });

    onSaved();
  };

  const handleDelete = async () => {
    await saveEducation({
      action: "DELETE",
      id: data.id,
    });
    onSaved();
  };

  return (
    <Box>
      <TextField
        label="Degree"
        required
        fullWidth
        sx={{ mb: 2 }}
        value={form.degree}
        onChange={handleChange("degree")}
        onBlur={handleBlur("degree")}
        error={touched.degree && !form.degree.trim()}
        helperText={
          touched.degree && !form.degree.trim() ? "Required" : ""
        }
      />

      <TextField
        label="Institution"
        required
        fullWidth
        sx={{ mb: 2 }}
        value={form.institution}
        onChange={handleChange("institution")}
        onBlur={handleBlur("institution")}
        error={touched.institution && !form.institution.trim()}
        helperText={
          touched.institution && !form.institution.trim()
            ? "Required"
            : ""
        }
      />

      <TextField
        label="Year / Duration"
        required
        fullWidth
        sx={{ mb: 2 }}
        value={form.year}
        onChange={handleChange("year")}
        onBlur={handleBlur("year")}
        error={touched.year && !form.year.trim()}
        helperText={
          touched.year && !form.year.trim() ? "Required" : ""
        }
      />

      {/* OPTIONAL */}
      <TextField
        label="Highlights (one per line)"
        fullWidth
        multiline
        minRows={4}
        sx={{ mb: 2 }}
        value={form.points}
        onChange={handleChange("points")}
      />

      <Box sx={{ display: "flex", gap: 2 }}>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={!isValid}
        >
          Save
        </Button>

        {data && (
          <Button
            variant="outlined"
            color="error"
            onClick={handleDelete}
          >
            Delete
          </Button>
        )}
      </Box>
    </Box>
  );
}

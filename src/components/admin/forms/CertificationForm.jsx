import { Box, TextField, Button } from "@mui/material";
import { useState, useEffect } from "react";
import { saveCertification } from "../../../api/certification";

export default function CertificationForm({ data, onSaved }) {
  const [form, setForm] = useState({
    title: "",
    platform: "",
    year: "",
    image: "",
    verify: "",
  });

  // 👇 track touched fields
  const [touched, setTouched] = useState({
    title: false,
    platform: false,
    year: false,
  });

  useEffect(() => {
    if (data) {
      setForm({
        title: data.title || "",
        platform: data.platform || "",
        year: data.year || "",
        image: data.image || "",
        verify: data.verify || "",
      });
      setTouched({ title: false, platform: false, year: false });
    }
  }, [data]);

  // ✅ required validation
  const isValid =
    form.title.trim() &&
    form.platform.trim() &&
    form.year.trim();

  const handleChange = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
  };

  const handleBlur = (key) => () => {
    setTouched({ ...touched, [key]: true });
  };

  const handleSave = async () => {
    if (!isValid) return;

    await saveCertification({
      action: data ? "UPDATE" : "ADD",
      id: data?.id,
      title: form.title,
      platform: form.platform,
      year: form.year,
      image: form.image,
      verify: form.verify,
    });

    onSaved();
  };

  const handleDelete = async () => {
    await saveCertification({
      action: "DELETE",
      id: data.id,
    });

    onSaved();
  };

  return (
    <Box>
      {/* REQUIRED */}
      <TextField
        label="Title"
        required
        fullWidth
        sx={{ mb: 2 }}
        value={form.title}
        onChange={handleChange("title")}
        onBlur={handleBlur("title")}
        error={touched.title && !form.title.trim()}
        helperText={
          touched.title && !form.title.trim() ? "Required" : ""
        }
      />

      <TextField
        label="Platform"
        required
        fullWidth
        sx={{ mb: 2 }}
        value={form.platform}
        onChange={handleChange("platform")}
        onBlur={handleBlur("platform")}
        error={touched.platform && !form.platform.trim()}
        helperText={
          touched.platform && !form.platform.trim() ? "Required" : ""
        }
      />

      <TextField
        label="Year"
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
        label="Image URL"
        fullWidth
        sx={{ mb: 2 }}
        value={form.image}
        onChange={handleChange("image")}
      />

      <TextField
        label="Verification URL"
        fullWidth
        sx={{ mb: 2 }}
        value={form.verify}
        onChange={handleChange("verify")}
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

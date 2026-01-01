import { Box, TextField, Button } from "@mui/material";
import { useState, useEffect } from "react";
import { saveProject } from "../../../api/project";

export default function ProjectForm({ data, onSaved }) {
  const [form, setForm] = useState({
    title: "",
    shortDesc: "",
    description: "",
    tech: "",
    github: "",
    live: "",
  });

  const [touched, setTouched] = useState({
    title: false,
    shortDesc: false,
    description: false,
    tech: false,
  });

  useEffect(() => {
    if (data) {
      setForm({
        title: data.title || "",
        shortDesc: data.shortDesc || "",
        description: data.description || "",
        tech: data.tech?.join(",") || "",
        github: data.github || "",
        live: data.live || "",
      });
    } else {
      setForm({
        title: "",
        shortDesc: "",
        description: "",
        tech: "",
        github: "",
        live: "",
      });
    }

    setTouched({
      title: false,
      shortDesc: false,
      description: false,
      tech: false,
    });
  }, [data]);

  // ✅ required validation (github & live excluded)
  const isValid =
    form.title.trim() &&
    form.shortDesc.trim() &&
    form.description.trim() &&
    form.tech.trim();

  const handleChange = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
  };

  const handleBlur = (key) => () => {
    setTouched({ ...touched, [key]: true });
  };

  const handleSave = async () => {
    if (!isValid) return;

    await saveProject({
      action: data ? "UPDATE" : "ADD",
      id: data?.id,
      title: form.title,
      shortDesc: form.shortDesc,
      description: form.description,
      tech: form.tech.split(",").map((t) => t.trim()),
      github: form.github,
      live: form.live,
    });

    onSaved();
  };

  const handleDelete = async () => {
    await saveProject({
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
        label="Short Description"
        required
        fullWidth
        sx={{ mb: 2 }}
        value={form.shortDesc}
        onChange={handleChange("shortDesc")}
        onBlur={handleBlur("shortDesc")}
        error={touched.shortDesc && !form.shortDesc.trim()}
        helperText={
          touched.shortDesc && !form.shortDesc.trim()
            ? "Required"
            : ""
        }
      />

      <TextField
        label="Description"
        required
        fullWidth
        multiline
        minRows={3}
        sx={{ mb: 2 }}
        value={form.description}
        onChange={handleChange("description")}
        onBlur={handleBlur("description")}
        error={touched.description && !form.description.trim()}
        helperText={
          touched.description && !form.description.trim()
            ? "Required"
            : ""
        }
      />

      <TextField
        label="Tech (comma separated)"
        required
        fullWidth
        sx={{ mb: 2 }}
        value={form.tech}
        onChange={handleChange("tech")}
        onBlur={handleBlur("tech")}
        error={touched.tech && !form.tech.trim()}
        helperText={
          touched.tech && !form.tech.trim() ? "Required" : ""
        }
      />

      {/* OPTIONAL */}
      <TextField
        label="GitHub URL"
        fullWidth
        sx={{ mb: 2 }}
        value={form.github}
        onChange={handleChange("github")}
      />

      <TextField
        label="Live URL"
        fullWidth
        sx={{ mb: 2 }}
        value={form.live}
        onChange={handleChange("live")}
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

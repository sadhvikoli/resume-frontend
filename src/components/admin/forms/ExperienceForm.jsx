import { Box, TextField, Button } from "@mui/material";
import { useState, useEffect } from "react";
import { saveExperience } from "../../../api/experience";

export default function ExperienceForm({ data, onSaved }) {
  const [form, setForm] = useState({
    role: "",
    company: "",
    duration: "",
    description: {
      main: "",
      points: "",
    },
  });

  // 👇 track touched fields
  const [touched, setTouched] = useState({
    role: false,
    company: false,
    duration: false,
    main: false,
    points: false,
  });

  useEffect(() => {
    if (data) {
      setForm({
        role: data.role || "",
        company: data.company || "",
        duration: data.duration || "",
        description: {
          main: data.description?.main || "",
          points: data.description?.points?.join("\n") || "",
        },
      });

      // reset touched on edit switch
      setTouched({
        role: false,
        company: false,
        duration: false,
        main: false,
        points: false,
      });
    }
  }, [data]);

  // ✅ validation: everything required
  const isValid =
    form.role.trim() &&
    form.company.trim() &&
    form.duration.trim() &&
    form.description.main.trim() &&
    form.description.points.trim();

  const handleChange = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
  };

  const handleDescChange = (key) => (e) => {
    setForm({
      ...form,
      description: { ...form.description, [key]: e.target.value },
    });
  };

  const handleBlur = (key) => () => {
    setTouched({ ...touched, [key]: true });
  };

  const handleSave = async () => {
    if (!isValid) return;

    await saveExperience({
      action: data ? "UPDATE" : "ADD",
      id: data?.id,
      role: form.role,
      company: form.company,
      duration: form.duration,
      description: {
        main: form.description.main,
        points: form.description.points.split("\n"),
      },
    });

    onSaved();
  };

  const handleDelete = async () => {
    await saveExperience({
      action: "DELETE",
      id: data.id,
    });

    onSaved();
  };

  return (
    <Box>
      <TextField
        label="Role"
        required
        fullWidth
        sx={{ mb: 2 }}
        value={form.role}
        onChange={handleChange("role")}
        onBlur={handleBlur("role")}
        error={touched.role && !form.role.trim()}
        helperText={touched.role && !form.role.trim() ? "Required" : ""}
      />

      <TextField
        label="Company"
        required
        fullWidth
        sx={{ mb: 2 }}
        value={form.company}
        onChange={handleChange("company")}
        onBlur={handleBlur("company")}
        error={touched.company && !form.company.trim()}
        helperText={touched.company && !form.company.trim() ? "Required" : ""}
      />

      <TextField
        label="Duration"
        required
        fullWidth
        sx={{ mb: 2 }}
        value={form.duration}
        onChange={handleChange("duration")}
        onBlur={handleBlur("duration")}
        error={touched.duration && !form.duration.trim()}
        helperText={touched.duration && !form.duration.trim() ? "Required" : ""}
      />

      <TextField
        label="Main Description"
        required
        fullWidth
        multiline
        sx={{ mb: 2 }}
        value={form.description.main}
        onChange={handleDescChange("main")}
        onBlur={handleBlur("main")}
        error={touched.main && !form.description.main.trim()}
        helperText={
          touched.main && !form.description.main.trim() ? "Required" : ""
        }
      />

      <TextField
        label="Bullet Points (one per line)"
        required
        fullWidth
        multiline
        minRows={4}
        sx={{ mb: 2 }}
        value={form.description.points}
        onChange={handleDescChange("points")}
        onBlur={handleBlur("points")}
        error={touched.points && !form.description.points.trim()}
        helperText={
          touched.points && !form.description.points.trim() ? "Required" : ""
        }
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

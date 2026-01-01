import { Box, TextField, Button } from "@mui/material";
import { useState, useEffect } from "react";
import { saveSkill } from "../../../api/skills";

export default function SkillForm({ data, onSaved }) {
  const [category, setCategory] = useState("");
  const [items, setItems] = useState("");

  // 👇 track touched fields
  const [touched, setTouched] = useState({
    category: false,
    items: false,
  });

  useEffect(() => {
    if (data) {
      setCategory(data.category || "");
      setItems(
        data.items?.map((i) => `${i.name}:${i.level}`).join("\n") || ""
      );
    } else {
      setCategory("");
      setItems("");
    }

    // reset touched when switching add/edit
    setTouched({
      category: false,
      items: false,
    });
  }, [data]);

  // ✅ validation: everything required
  const isValid =
    category.trim() &&
    items.trim();

  const handleSave = async () => {
    if (!isValid) return;

    await saveSkill({
      action: data ? "UPDATE" : "ADD",
      id: data?.id,
      category,
      items: items.split("\n").map((line) => {
        const [name, level] = line.split(":");
        return {
          name: name?.trim(),
          level: Number(level),
        };
      }),
    });

    onSaved();
  };

  const handleDelete = async () => {
    await saveSkill({
      action: "DELETE",
      id: data.id,
    });

    onSaved();
  };

  return (
    <Box>
      <TextField
        label="Category"
        required
        fullWidth
        sx={{ mb: 2 }}
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        onBlur={() => setTouched({ ...touched, category: true })}
        error={touched.category && !category.trim()}
        helperText={
          touched.category && !category.trim() ? "Required" : ""
        }
      />

      <TextField
        label="Skills (name:level per line)"
        required
        fullWidth
        multiline
        minRows={5}
        sx={{ mb: 2 }}
        value={items}
        onChange={(e) => setItems(e.target.value)}
        onBlur={() => setTouched({ ...touched, items: true })}
        error={touched.items && !items.trim()}
        helperText={
          touched.items && !items.trim() ? "Required" : ""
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

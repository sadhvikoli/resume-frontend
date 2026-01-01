import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import useProfileData from "../../../hooks/useProfileData";
import { updateProfile } from "../../../api/profile";

export default function AdminProfile() {
  const { data, loading, refresh } = useProfileData();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  if (loading || !form) return null;

  // ✅ required fields validation
  const isValid =
    form.name?.trim() &&
    form.headline?.trim() &&
    form.intro?.trim() &&
    form.email?.trim() &&
    form.location?.trim();

  const handleChange = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
  };

  const handleSave = async () => {
    if (!isValid) return;

    try {
      setSaving(true);
      await updateProfile(form);
      await refresh();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "#0d1117",
        minHeight: "100vh",
        color: "#c9d1d9",
      }}
    >
      <Container maxWidth="sm" sx={{ py: 6 }}>
        <Typography
          variant="h4"
          sx={{ fontFamily: "monospace", mb: 3 }}
        >
          Edit Profile
        </Typography>

        {/* REQUIRED */}
        <TextField
          label="Name"
          required
          fullWidth
          error={!form.name?.trim()}
          helperText={!form.name?.trim() ? "Required" : ""}
          sx={{ mb: 2 }}
          value={form.name || ""}
          onChange={handleChange("name")}
        />

        <TextField
          label="Headline"
          required
          fullWidth
          error={!form.headline?.trim()}
          helperText={!form.headline?.trim() ? "Required" : ""}
          sx={{ mb: 2 }}
          value={form.headline || ""}
          onChange={handleChange("headline")}
        />

        <TextField
          label="Intro"
          required
          fullWidth
          multiline
          minRows={3}
          error={!form.intro?.trim()}
          helperText={!form.intro?.trim() ? "Required" : ""}
          sx={{ mb: 2 }}
          value={form.intro || ""}
          onChange={handleChange("intro")}
        />

        <TextField
          label="Email"
          required
          fullWidth
          error={!form.email?.trim()}
          helperText={!form.email?.trim() ? "Required" : ""}
          sx={{ mb: 2 }}
          value={form.email || ""}
          onChange={handleChange("email")}
        />

        <TextField
          label="Location"
          required
          fullWidth
          error={!form.location?.trim()}
          helperText={!form.location?.trim() ? "Required" : ""}
          sx={{ mb: 2 }}
          value={form.location || ""}
          onChange={handleChange("location")}
        />

        {/* OPTIONAL */}
        <TextField
          label="Photo URL"
          fullWidth
          sx={{ mb: 2 }}
          value={form.photo || ""}
          onChange={handleChange("photo")}
        />

        <TextField
          label="GitHub URL"
          fullWidth
          sx={{ mb: 2 }}
          value={form.github || ""}
          onChange={handleChange("github")}
        />

        <TextField
          label="LinkedIn URL"
          fullWidth
          sx={{ mb: 3 }}
          value={form.linkedin || ""}
          onChange={handleChange("linkedin")}
        />

        <Button
          variant="contained"
          onClick={handleSave}
          disabled={saving || !isValid}
          fullWidth
        >
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </Container>
    </Box>
  );
}

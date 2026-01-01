import { Box, Container, Typography, Link } from "@mui/material";
import useProfileData from "../hooks/useProfileData";
import Loading from "../components/common/Loading";

export default function Contact() {
  const { data, loading } = useProfileData();
  if (loading) return <Loading />;

  return (
    <Box
      sx={{
        backgroundColor: "#0d1117",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        color: "#c9d1d9",
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="h4"
          sx={{ fontFamily: "monospace", fontWeight: 600, mb: 2 }}
        >
          Contact
        </Typography>

        <Typography
          sx={{
            fontFamily: "monospace",
            color: "#8b949e",
            mb: 3,
            maxWidth: 600,
          }}
        >
          {data.intro}
        </Typography>

        <Typography sx={{ fontFamily: "monospace", mb: 1 }}>
          📍 {data.location}
        </Typography>

        <Typography sx={{ fontFamily: "monospace", mb: 1 }}>
          Email:{" "}
          <Link href={`mailto:${data.email}`} sx={{ color: "#58a6ff" }}>
            {data.email}
          </Link>
        </Typography>

        <Typography sx={{ fontFamily: "monospace", mb: 1 }}>
          GitHub:{" "}
          <Link href={data.github} target="_blank" sx={{ color: "#58a6ff" }}>
            {data.github}
          </Link>
        </Typography>

        <Typography sx={{ fontFamily: "monospace" }}>
          LinkedIn:{" "}
          <Link
            href={data.linkedin}
            target="_blank"
            sx={{ color: "#58a6ff" }}
          >
            {data.linkedin}
          </Link>
        </Typography>
      </Container>
    </Box>
  );
}

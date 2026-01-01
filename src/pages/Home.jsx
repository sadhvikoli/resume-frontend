import { Box, Container, Typography, Avatar } from "@mui/material";
import useProfileData from "../hooks/useProfileData";
import Loading from "../components/common/Loading";

export default function Home() {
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
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          {/* Profile photo */}
          <Avatar
            src={data.photoUrl}
            alt={data.name}
            sx={{
              width: 140,
              height: 140,
              border: "2px solid #30363d",
            }}
          />

          {/* Intro */}
          <Box>
            <Typography
              variant="h3"
              sx={{ fontFamily: "monospace", fontWeight: 700 }}
            >
              Hi, I&apos;m {data.name}
            </Typography>

            <Typography
              sx={{
                mt: 1,
                fontFamily: "monospace",
                color: "#8b949e",
              }}
            >
              {data.headline}
            </Typography>

            <Typography
              sx={{
                mt: 2,
                fontFamily: "monospace",
                maxWidth: 500,
              }}
            >
              {data.intro}
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

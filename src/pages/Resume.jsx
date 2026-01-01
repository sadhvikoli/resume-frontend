import { Container, Box } from "@mui/material";
import useResumeData from "../hooks/useResumeData";
import Loading from "../components/common/Loading";
import ResumeContainer from "../components/resume/ResumeContainer";

export default function Resume() {
  const { data, loading } = useResumeData();
  if (loading) return <Loading />;

  return (
    <Box
      sx={{
        backgroundColor: "#0d1117", // GitHub dark
        minHeight: "100vh",
        color: "#c9d1d9",
      }}
    >
      <Container maxWidth="md">
        <Box
          sx={{
            py: 6,
          }}
        >
          <ResumeContainer data={data} />
        </Box>
      </Container>
    </Box>
  );
}

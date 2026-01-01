import { useEffect, useState } from "react";
import { fetchResume } from "../api/resumeApi"; // 👈 adjust path if needed

export default function useResumeData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    fetchResume()
      .then((resume) => {
        if (mounted) {
          setData(resume);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Failed to load resume", err);
        if (mounted) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  return { data, loading, error };
}

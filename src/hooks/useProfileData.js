import { useEffect, useState } from "react";
import { fetchProfile } from "../api/profile";

export default function useProfileData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const profile = await fetchProfile();
      setData(profile);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return { data, loading, refresh: load };
}

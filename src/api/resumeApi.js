const API_BASE = "http://localhost:8080/api";

export async function fetchResume() {
  const res = await fetch(`${API_BASE}/resume`);

  if (!res.ok) {
    throw new Error("Failed to fetch resume");
  }

  const json = await res.json();
  return json.data; 
}

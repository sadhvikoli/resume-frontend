import { getAuthToken } from "../utils/auth";

const API_BASE = "http://localhost:8080/api";

export async function saveProject(payload) {
  const res = await fetch(`${API_BASE}/admin/projects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getAuthToken()}`,
    },
    body: JSON.stringify(payload),
  });

  const json = await res.json();

  if (!res.ok || json.status === false) {
    throw new Error(json.message || "Project update failed");
  }

  return json;
}

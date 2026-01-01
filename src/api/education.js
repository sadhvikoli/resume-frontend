import { getAuthToken } from "../utils/auth";

const API_BASE = "http://localhost:8080/api";

export async function saveEducation(payload) {
  const res = await fetch(`${API_BASE}/admin/education`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getAuthToken()}`,
    },
    body: JSON.stringify(payload),
  });

  const json = await res.json();

  if (!res.ok || json.status === false) {
    throw new Error(json.message || "Education update failed");
  }

  return json;
}

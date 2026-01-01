// api/certification.js
import { getAuthToken } from "../utils/auth";

const API_BASE = "http://localhost:8080/api";

export async function saveCertification(payload) {
  const token = getAuthToken();

  if (!token) {
    throw new Error("Not authenticated");
  }

  const res = await fetch(`${API_BASE}/admin/certifications`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const json = await res.json();

  if (!res.ok || json.status === false) {
    throw new Error(json.message || "Certification update failed");
  }

  return json;
}

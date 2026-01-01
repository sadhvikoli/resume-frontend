import { getAuthToken } from "../utils/auth";

const API_BASE = "http://localhost:8080/api";

export async function fetchProfile() {
  const res = await fetch(`${API_BASE}/profile`, {
    headers: {
      Authorization: `Bearer ${getAuthToken()}`,
    },
  });

  if (!res.ok) throw new Error("Failed to fetch profile");

  const json = await res.json();
  return json.data;
}

export async function updateProfile(payload) {
  const res = await fetch(`${API_BASE}/admin/profile`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getAuthToken()}`,
    },
    body: JSON.stringify(payload),
  });

  const json = await res.json();

  if (!res.ok || json.status === false) {
    throw new Error(json.message || "Failed to update profile");
  }

  return json;
}

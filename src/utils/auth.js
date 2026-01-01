const API_BASE = "http://localhost:8080/api";

/* ---------------- LOGIN ---------------- */
export async function login(email, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const json = await res.json();

  if (!res.ok || !json.status) {
    throw new Error(json.message || "Login failed");
  }

  // ✅ store token
  localStorage.setItem("adminToken", json.data);
  return true;
}

/* ---------------- LOGOUT ---------------- */
export function logout() {
  localStorage.removeItem("adminToken");
}

/* ---------------- AUTH CHECK ---------------- */
export function isAuthenticated() {
  return Boolean(localStorage.getItem("adminToken"));
}

/* ---------------- TOKEN ACCESS ---------------- */
export function getAuthToken() {
  return localStorage.getItem("adminToken");
}

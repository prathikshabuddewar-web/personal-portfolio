// All calls to the backend live here, so components stay simple.
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function getProjects() {
  const res = await fetch(BASE_URL + "/api/projects");
  if (!res.ok) throw new Error("Could not load projects");
  return res.json();
}

export async function sendMessage(formData) {
  const res = await fetch(BASE_URL + "/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Something went wrong");
  return data;
}

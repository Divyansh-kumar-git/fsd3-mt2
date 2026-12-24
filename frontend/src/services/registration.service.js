const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function getRegistrations() {
  const response = await fetch(`${API_URL}/api/registrations`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Could not load registrations");
  return data;
}

export async function addRegistration(registrationData) {
  const response = await fetch(`${API_URL}/api/registrations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(registrationData)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Could not register student");
  return data;
}

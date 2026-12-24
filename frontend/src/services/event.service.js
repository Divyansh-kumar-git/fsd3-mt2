const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function getEvents(search = "") {
  const response = await fetch(`${API_URL}/api/events?search=${encodeURIComponent(search)}`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Could not load events");
  return data;
}

export async function addEvent(eventData) {
  const response = await fetch(`${API_URL}/api/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(eventData)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Could not add event");
  return data;
}

export async function removeEvent(id) {
  const response = await fetch(`${API_URL}/api/events/${id}`, { method: "DELETE" });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Could not delete event");
  return data;
}

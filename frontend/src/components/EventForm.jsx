import { useState } from "react";

const initialForm = {
  title: "", description: "", category: "Workshop",
  venue: "", eventDate: "", maxParticipants: ""
};

export default function EventForm({ onAdd }) {
  const [form, setForm] = useState(initialForm);
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await onAdd({ ...form, maxParticipants: Number(form.maxParticipants) });
      setForm(initialForm);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="panel form-grid" onSubmit={submit}>
      <h2 className="full">Add New Event</h2>
      <label>Event Title<input name="title" value={form.title} onChange={change} required /></label>
      <label>Category<select name="category" value={form.category} onChange={change}>
        {["Workshop", "Seminar", "Hackathon", "Competition"].map(x => <option key={x}>{x}</option>)}
      </select></label>
      <label>Venue<input name="venue" value={form.venue} onChange={change} required /></label>
      <label>Event Date<input type="date" name="eventDate" value={form.eventDate} onChange={change} required /></label>
      <label>Maximum Participants<input type="number" min="1" name="maxParticipants" value={form.maxParticipants} onChange={change} required /></label>
      <label className="full">Description<textarea name="description" value={form.description} onChange={change} required /></label>
      <button className="primary full" disabled={busy}>{busy ? "Adding..." : "Add Event"}</button>
    </form>
  );
}

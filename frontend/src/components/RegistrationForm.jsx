import { useState } from "react";

const initialForm = {
  studentName: "", rollNumber: "", email: "", department: "", eventId: ""
};

export default function RegistrationForm({ events, onRegister }) {
  const [form, setForm] = useState(initialForm);
  const [busy, setBusy] = useState(false);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    try {
      await onRegister(form);
      setForm(initialForm);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="panel form-grid" onSubmit={submit}>
      <h2 className="full">Student Registration Form</h2>
      <label>Student Name<input name="studentName" value={form.studentName} onChange={change} required /></label>
      <label>Roll Number<input name="rollNumber" value={form.rollNumber} onChange={change} required /></label>
      <label>Email<input type="email" name="email" value={form.email} onChange={change} required /></label>
      <label>Department<input name="department" value={form.department} onChange={change} required /></label>
      <label className="full">Select Event
        <select name="eventId" value={form.eventId} onChange={change} required>
          <option value="">-- Choose an event --</option>
          {events.map(event => <option value={event._id} key={event._id}>{event.title} — {event.category}</option>)}
        </select>
      </label>
      <button className="primary full" disabled={busy || !events.length}>
        {busy ? "Registering..." : "Register Student"}
      </button>
      {!events.length && <p className="full muted">Add an event before registering students.</p>}
    </form>
  );
}

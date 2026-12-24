import EventForm from "../components/EventForm.jsx";
import EventList from "../components/EventList.jsx";

export default function Events({ events, onAdd, onDelete }) {
  return (
    <section>
      <div className="page-heading"><p className="eyebrow">EVENT MANAGEMENT</p><h1>Manage Events</h1>
        <p className="muted">Create, view and remove campus events.</p></div>
      <EventForm onAdd={onAdd} />
      <h2 className="section-title">Available Events ({events.length})</h2>
      <EventList events={events} onDelete={onDelete} />
    </section>
  );
}

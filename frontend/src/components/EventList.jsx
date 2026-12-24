export default function EventList({ events, onDelete }) {
  if (!events.length) return <div className="empty">No events available. Add your first event above.</div>;

  return (
    <div className="event-grid">
      {events.map(event => (
        <article className="event-card" key={event._id}>
          <span className="tag">{event.category}</span>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <div className="event-meta">📍 {event.venue}</div>
          <div className="event-meta">📅 {new Date(event.eventDate).toLocaleDateString()}</div>
          <div className="event-meta">👥 Maximum: {event.maxParticipants}</div>
          <button className="danger" onClick={() => onDelete(event._id)}>Delete Event</button>
        </article>
      ))}
    </div>
  );
}

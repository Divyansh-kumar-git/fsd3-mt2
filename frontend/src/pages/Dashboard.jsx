export default function Dashboard({ events, registrations }) {
  return (
    <section>
      <div className="page-heading">
        <p className="eyebrow">OVERVIEW</p>
        <h1>Campus Event Dashboard</h1>
        <p className="muted">Manage campus activities and student participation.</p>
      </div>
      <div className="stats-grid">
        <div className="stat-card"><span>Total Events</span><strong>{events.length}</strong><small>Events created</small></div>
        <div className="stat-card"><span>Total Registrations</span><strong>{registrations.length}</strong><small>Student sign-ups</small></div>
      </div>
      <div className="panel">
        <h2>Recent Events</h2>
        {events.length === 0 ? <p className="muted">No events have been added yet.</p> :
          events.slice(0, 5).map(event => <div className="simple-row" key={event._id}>
            <div><strong>{event.title}</strong><p className="muted">{event.category} · {event.venue}</p></div>
            <span className="tag">{new Date(event.eventDate).toLocaleDateString()}</span>
          </div>)}
      </div>
    </section>
  );
}

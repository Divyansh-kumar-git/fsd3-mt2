export default function Registrations({ registrations }) {
  return (
    <section>
      <div className="page-heading"><p className="eyebrow">STUDENT RECORDS</p><h1>View Registrations</h1>
        <p className="muted">Students registered for each campus event.</p></div>
      <div className="panel table-wrap">
        <table>
          <thead><tr><th>Student</th><th>Roll Number</th><th>Email</th><th>Department</th><th>Event</th></tr></thead>
          <tbody>
            {registrations.map(item => <tr key={item._id}>
              <td>{item.studentName}</td><td>{item.rollNumber}</td><td>{item.email}</td>
              <td>{item.department}</td><td>{item.eventId?.title || "Event unavailable"}</td>
            </tr>)}
          </tbody>
        </table>
        {!registrations.length && <p className="empty">No students have registered yet.</p>}
      </div>
    </section>
  );
}

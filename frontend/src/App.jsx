import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Events from "./pages/Events.jsx";
import Registrations from "./pages/Registrations.jsx";
import RegistrationForm from "./components/RegistrationForm.jsx";
import { getEvents, addEvent, removeEvent } from "./services/event.service.js";
import { getRegistrations, addRegistration } from "./services/registration.service.js";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    try {
      const [eventData, registrationData] = await Promise.all([getEvents(), getRegistrations()]);
      setEvents(eventData);
      setRegistrations(registrationData);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const runAction = async (action, successMessage) => {
    try {
      await action();
      await loadData();
      setMessage(successMessage);
      setError("");
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setError(err.message);
      setMessage("");
    }
  };

  return (
    <div className="app-shell">
      <Navbar page={page} setPage={setPage} />
      <main className="main-content">
        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert error">{error} — Check that the backend and MongoDB are running.</div>}
        {page === "dashboard" && <Dashboard events={events} registrations={registrations} />}
        {page === "events" && <Events events={events}
          onAdd={data => runAction(() => addEvent(data), "Event added successfully.")}
          onDelete={id => {
            if (window.confirm("Delete this event and its registrations?")) {
              runAction(() => removeEvent(id), "Event deleted successfully.");
            }
          }} />}
        {page === "register" && <section>
          <div className="page-heading"><p className="eyebrow">JOIN AN EVENT</p><h1>Student Registration</h1>
            <p className="muted">Fill in your details and select an available event.</p></div>
          <RegistrationForm events={events}
            onRegister={data => runAction(() => addRegistration(data), "Student registered successfully.")} />
        </section>}
        {page === "registrations" && <Registrations registrations={registrations} />}
      </main>
      <footer>Campus Event Registration System · Name: Divyansh Kumar · Roll No.: 2500320100476</footer>
    </div>
  );
}

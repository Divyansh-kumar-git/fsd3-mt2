export default function Navbar({ page, setPage }) {
  const links = [
    ["dashboard", "Dashboard"],
    ["events", "Manage Events"],
    ["register", "Student Registration"],
    ["registrations", "View Registrations"]
  ];

  return (
    <header className="navbar">
      <div className="brand">Campus<span>Events</span></div>
      <nav>
        {links.map(([key, label]) => (
          <button key={key} className={page === key ? "nav-link active" : "nav-link"}
            onClick={() => setPage(key)}>{label}</button>
        ))}
      </nav>
    </header>
  );
}

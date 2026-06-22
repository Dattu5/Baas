import UserSection from "./UserSection";
import NotesSection from "./NotesSection";
import NotificationSection from "./NotificationSection";

function DemoDashboard() {
  const services = [
    { port: "3001", label: "User Service", color: "#2563eb" },
    { port: "3002", label: "Notes Service", color: "#059669" },
    { port: "3003", label: "Notification Service", color: "#dc2626" },
  ];

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <div className="brand-logo">
              <div className="brand-logo-inner" />
            </div>
            <h1 className="brand-title">BaaS Demo Dashboard</h1>
            <span className="brand-sub">Microservices API Tester</span>
          </div>

          <div className="service-pills">
            {services.map((s) => (
              <span
                key={s.port}
                className="service-pill"
                style={{ "--pill-color": s.color }}
              >
                <span className="service-pill__dot" />
                {s.label}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="app-main">
        <div className="section-grid">
          <UserSection />
          <NotesSection />
          <NotificationSection />
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        BaaS Microservices Demo &nbsp;&middot;&nbsp; User :3001 &nbsp;&middot;&nbsp; Notes :3002 &nbsp;&middot;&nbsp; Notifications :3003
      </footer>
    </div>
  );
}

export default DemoDashboard;

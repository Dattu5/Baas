import { useState, useEffect } from "react";
import { notificationApi } from "../services/api";

const NOTIFICATION_TYPES = ["general", "note_created", "reminder", "alert"];

function NotificationSection() {
  const [notifications, setNotifications] = useState([]);
  const [form, setForm] = useState({ userId: "", noteId: "", title: "", type: "general" });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchNotifications();
  }, []);

  async function fetchNotifications() {
    setFetching(true);
    try {
      const res = await notificationApi.getAllNotifications();
      setNotifications(res.data || []);
    } catch (err) {
      console.error("Failed to fetch notifications:", err.message);
    } finally {
      setFetching(false);
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const payload = {
        type: form.type,
        userId: form.userId.trim(),
        noteId: form.noteId.trim() || undefined,
        title: form.title.trim() || undefined,
      };
      const res = await notificationApi.triggerNotification(payload);
      setMessage({
        type: "success",
        text: `Notification queued. Job ID: ${res.jobId}`,
      });
      setForm({ userId: "", noteId: "", title: "", type: "general" });
      setTimeout(fetchNotifications, 1500);
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  }

  function getStatusBadge(status) {
    const map = {
      sent: "badge badge--success",
      pending: "badge badge--warning",
      failed: "badge badge--error",
    };
    return map[status] || "badge badge--default";
  }

  return (
    <div className="service-card">
      {/* Card Header */}
      <div className="card-header">
        <div
          className="card-header-accent"
          style={{ background: "#dc2626" }}
        />
        <div>
          <h2 className="card-title">Notification Service</h2>
          <p className="card-subtitle">
            POST /notifications/notify &nbsp;&middot;&nbsp; GET /notifications
          </p>
        </div>
        <span className="port-badge">:3003</span>
      </div>

      {/* Trigger Notification Form */}
      <form onSubmit={handleSubmit} className="api-form">
        <h3 className="form-heading">Trigger Notification</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="notif-userId">User ID</label>
            <input
              id="notif-userId"
              name="userId"
              type="text"
              placeholder="user123"
              value={form.userId}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="notif-type">Type</label>
            <select
              id="notif-type"
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              {NOTIFICATION_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="notif-title">Title</label>
            <input
              id="notif-title"
              name="title"
              type="text"
              placeholder="New note created"
              value={form.title}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="notif-noteId">Note ID (optional)</label>
            <input
              id="notif-noteId"
              name="noteId"
              type="text"
              placeholder="64fa12..."
              value={form.noteId}
              onChange={handleChange}
            />
          </div>
        </div>

        <button className="btn btn--primary" type="submit" disabled={loading}>
          {loading ? <span className="spinner" /> : null}
          {loading ? "Queuing..." : "Trigger Notification"}
        </button>
      </form>

      {/* Message */}
      {message && (
        <div className={`message message--${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Notification History */}
      <div className="data-section">
        <div className="data-header">
          <h3 className="form-heading">Notification History</h3>
          <button
            className="btn btn--ghost"
            onClick={fetchNotifications}
            disabled={fetching}
          >
            {fetching ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {fetching && <p className="loading-text">Loading...</p>}

        {!fetching && notifications.length === 0 && (
          <p className="empty-state">No notifications yet. Trigger one above.</p>
        )}

        {!fetching && notifications.length > 0 && (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Type</th>
                  <th>User ID</th>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {notifications.map((n, i) => (
                  <tr key={n._id}>
                    <td className="row-num">{i + 1}</td>
                    <td><span className="type-pill">{n.type}</span></td>
                    <td>{n.userId}</td>
                    <td>{n.metadata?.title || "—"}</td>
                    <td>
                      <span className={getStatusBadge(n.status)}>
                        {n.status || "queued"}
                      </span>
                    </td>
                    <td className="muted">
                      {new Date(n.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default NotificationSection;

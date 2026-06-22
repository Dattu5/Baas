import { useState, useEffect } from "react";
import { userApi } from "../services/api";

function UserSection() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", age: "" });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [message, setMessage] = useState(null); // { type: "success"|"error", text: "" }

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    setFetching(true);
    try {
      const res = await userApi.getAllUsers();
      setUsers(res.data || []);
    } catch (err) {
      console.error("Failed to fetch users:", err.message);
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
        name: form.name.trim(),
        email: form.email.trim(),
        age: form.age ? parseInt(form.age, 10) : undefined,
      };
      await userApi.createUser(payload);
      setMessage({ type: "success", text: `User "${form.name}" created successfully.` });
      setForm({ name: "", email: "", age: "" });
      await fetchUsers();
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="service-card">
      {/* Card Header */}
      <div className="card-header">
        <div
          className="card-header-accent"
          style={{ background: "#2563eb" }}
        />
        <div>
          <h2 className="card-title">User Service</h2>
          <p className="card-subtitle">POST /users &nbsp;&middot;&nbsp; GET /users</p>
        </div>
        <span className="port-badge">:3001</span>
      </div>

      {/* Create User Form */}
      <form onSubmit={handleSubmit} className="api-form">
        <h3 className="form-heading">Create User</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="user-name">Name</label>
            <input
              id="user-name"
              name="name"
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="user-email">Email</label>
            <input
              id="user-email"
              name="email"
              type="email"
              placeholder="john@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group form-group--sm">
            <label htmlFor="user-age">Age</label>
            <input
              id="user-age"
              name="age"
              type="number"
              min="1"
              max="120"
              placeholder="25"
              value={form.age}
              onChange={handleChange}
            />
          </div>
        </div>

        <button className="btn btn--primary" type="submit" disabled={loading}>
          {loading ? <span className="spinner" /> : null}
          {loading ? "Creating..." : "Create User"}
        </button>
      </form>

      {/* Message */}
      {message && (
        <div className={`message message--${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Users List */}
      <div className="data-section">
        <div className="data-header">
          <h3 className="form-heading">All Users</h3>
          <button
            className="btn btn--ghost"
            onClick={fetchUsers}
            disabled={fetching}
          >
            {fetching ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {fetching && <p className="loading-text">Loading...</p>}

        {!fetching && users.length === 0 && (
          <p className="empty-state">No users found. Create one above.</p>
        )}

        {!fetching && users.length > 0 && (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, i) => (
                  <tr key={u._id}>
                    <td className="row-num">{i + 1}</td>
                    <td><strong>{u.name}</strong></td>
                    <td>{u.email}</td>
                    <td>{u.age ?? "—"}</td>
                    <td className="muted">
                      {new Date(u.createdAt).toLocaleDateString()}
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

export default UserSection;

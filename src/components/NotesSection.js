import { useState, useEffect } from "react";
import { notesApi } from "../services/api";

function NotesSection() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", userId: "", tags: "" });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  async function fetchNotes() {
    setFetching(true);
    try {
      const res = await notesApi.getAllNotes();
      setNotes(res.data || []);
    } catch (err) {
      console.error("Failed to fetch notes:", err.message);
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
      const tagsArray = form.tags
        ? form.tags.split(",").map((t) => t.trim()).filter(Boolean)
        : [];
      const payload = {
        title: form.title.trim(),
        content: form.content.trim(),
        userId: form.userId.trim(),
        tags: tagsArray,
      };
      await notesApi.createNote(payload);
      setMessage({ type: "success", text: `Note "${form.title}" created successfully.` });
      setForm({ title: "", content: "", userId: "", tags: "" });
      await fetchNotes();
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
          style={{ background: "#059669" }}
        />
        <div>
          <h2 className="card-title">Notes Service</h2>
          <p className="card-subtitle">POST /notes &nbsp;&middot;&nbsp; GET /notes</p>
        </div>
        <span className="port-badge">:3002</span>
      </div>

      {/* Create Note Form */}
      <form onSubmit={handleSubmit} className="api-form">
        <h3 className="form-heading">Create Note</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="note-title">Title</label>
            <input
              id="note-title"
              name="title"
              type="text"
              placeholder="Meeting Summary"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="note-userId">User ID</label>
            <input
              id="note-userId"
              name="userId"
              type="text"
              placeholder="user123"
              value={form.userId}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="note-content">Content</label>
          <textarea
            id="note-content"
            name="content"
            rows={3}
            placeholder="Write your note content here..."
            value={form.content}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="note-tags">Tags (comma separated)</label>
          <input
            id="note-tags"
            name="tags"
            type="text"
            placeholder="work, important, todo"
            value={form.tags}
            onChange={handleChange}
          />
        </div>

        <button className="btn btn--primary" type="submit" disabled={loading}>
          {loading ? <span className="spinner" /> : null}
          {loading ? "Creating..." : "Create Note"}
        </button>
      </form>

      {/* Message */}
      {message && (
        <div className={`message message--${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Notes List */}
      <div className="data-section">
        <div className="data-header">
          <h3 className="form-heading">All Notes</h3>
          <button
            className="btn btn--ghost"
            onClick={fetchNotes}
            disabled={fetching}
          >
            {fetching ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {fetching && <p className="loading-text">Loading...</p>}

        {!fetching && notes.length === 0 && (
          <p className="empty-state">No notes found. Create one above.</p>
        )}

        {!fetching && notes.length > 0 && (
          <div className="notes-grid">
            {notes.map((note) => (
              <div key={note._id} className="note-card">
                <div className="note-card__header">
                  <h4 className="note-card__title">{note.title}</h4>
                  <span className="note-card__user">{note.userId}</span>
                </div>
                <p className="note-card__content">{note.content}</p>
                {note.tags && note.tags.length > 0 && (
                  <div className="note-card__tags">
                    {note.tags.map((tag, idx) => (
                      <span key={idx} className="tag">{tag}</span>
                    ))}
                  </div>
                )}
                <p className="note-card__date muted">
                  {new Date(note.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default NotesSection;

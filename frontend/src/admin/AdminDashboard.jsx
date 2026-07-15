import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function AdminDashboard() {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const token = localStorage.getItem("admin_token");

  const authFetch = (path, opts = {}) =>
    fetch(`${API_URL}${path}`, {
      ...opts,
      headers: {
        ...(opts.headers || {}),
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await authFetch("/api/contact");
      if (res.status === 401) {
        localStorage.removeItem("admin_token");
        navigate("/admin/login");
        return;
      }
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load messages.");
      setMessages(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
      return;
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleRead = async (id, current) => {
    await authFetch(`/api/contact/${id}/read`, {
      method: "PATCH",
      body: JSON.stringify({ read: !current }),
    });
    load();
  };

  const remove = async (id) => {
    if (!confirm("Delete this message?")) return;
    await authFetch(`/api/contact/${id}`, { method: "DELETE" });
    load();
  };

  const logout = () => {
    localStorage.removeItem("admin_token");
    navigate("/admin/login");
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  return (
    <div className="admin-wrap">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 className="sec-title" style={{ marginBottom: 0 }}>
          Inbox {unreadCount > 0 && <span style={{ color: "var(--amber)", fontSize: 16 }}>({unreadCount} unread)</span>}
        </h2>
        <button className="btn" onClick={logout}>Log out</button>
      </div>

      {error && <div className="form-status err">{error}</div>}
      {loading && <p style={{ color: "var(--ink-soft)" }}>Loading…</p>}
      {!loading && messages.length === 0 && <p style={{ color: "var(--ink-soft)" }}>No messages yet.</p>}

      {messages.map((m) => (
        <div className={`msg-row ${m.read ? "" : "unread"}`} key={m.id}>
          <div className="msg-top">
            <div>
              <span className="msg-name">{m.name}</span>{" "}
              <span className="msg-email">&lt;{m.email}&gt;</span>
            </div>
            <div className="msg-date">{new Date(m.createdAt).toLocaleString()}</div>
          </div>
          <div style={{ color: "var(--ink-soft)", fontSize: 14 }}>{m.message}</div>
          <div className="msg-actions">
            <button className="btn" onClick={() => toggleRead(m.id, m.read)}>
              {m.read ? "Mark unread" : "Mark read"}
            </button>
            <button className="btn" onClick={() => remove(m.id)}>Delete</button>
            <a className="btn" href={`mailto:${m.email}`}>Reply</a>
          </div>
        </div>
      ))}
    </div>
  );
}

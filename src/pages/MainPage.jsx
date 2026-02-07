import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchUsers } from "../services/api.js";
import { useAuth } from "../auth/AuthContext.jsx";

export default function MainPage() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const nav = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError("");

    fetchUsers()
      .then((data) => {
        if (alive) setUsers(data);
      })
      .catch((e) => {
        if (alive) setError(e.message || "Failed to load");
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q),
    );
  }, [users, query]);

  return (
    <div className="container">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <div>
          <h1 className="h1">Users</h1>
          <p className="p">Search and click a user to view details.</p>
        </div>
        <button className="btn btnGhost" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="spacer" />

      <input
        className="input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name, username, email..."
      />

      <div className="spacer" />

      {loading ? <p className="p">Loading...</p> : null}
      {error ? <div className="error">{error}</div> : null}

      <div className="spacer" />

      <div className="row" style={{ gap: 12 }}>
        {filtered.map((u) => (
          <button
            key={u.id}
            className="card cardHover"
            style={{ textAlign: "left", flex: "1 1 320px", cursor: "pointer" }}
            onClick={() => nav(`/detail/${u.id}`)}
          >
            <div
              className="cardTitleCenter"
              style={{ fontWeight: 800, fontSize: 16 }}
            >
              {u.name}
            </div>
            <p className="p">@{u.username}</p>
            <p className="p">{u.email}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

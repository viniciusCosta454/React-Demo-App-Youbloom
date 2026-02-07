import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchUser } from "../services/api.js";

export default function DetailPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError("");

    fetchUser(id)
      .then((data) => {
        if (alive) setUser(data);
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
  }, [id]);

  return (
    <div className="container">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <div>
          <h1 className="h1">User Details</h1>
          <p className="p">ID: {id}</p>
        </div>
        <Link className="btn btnGhost" to="/">
          Back
        </Link>
      </div>

      <div className="spacer" />

      {loading ? <p className="p">Loading...</p> : null}
      {error ? <div className="error">{error}</div> : null}

      {user ? (
        <div className="card">
          <div style={{ fontWeight: 900, fontSize: 18 }}>{user.name}</div>
          <p className="p">{user.email}</p>

          <div className="spacer" />
          <p className="p">Username: {user.username}</p>
          <p className="p">Phone: {user.phone}</p>
          <p className="p">Website: {user.website}</p>

          <div className="spacer" />
          <div style={{ fontWeight: 800 }}>Company</div>
          <p className="p">{user.company?.name}</p>
          <p className="p">{user.company?.catchPhrase}</p>
        </div>
      ) : null}
    </div>
  );
}

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import { isMockAllowed, isValidPhoneKE } from "../auth/validators.js";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();
  const { login } = useAuth();

  function onSubmit(e) {
    e.preventDefault();
    setError("");

    if (!isValidPhoneKE(phone)) {
      setError("Phone is required and must start with +254.");
      return;
    }
    if (!isMockAllowed(phone)) {
      setError("Invalid phone. Try +254712345678.");
      return;
    }

    login();
    nav("/", { replace: true });
  }

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 520, margin: "48px auto" }}>
        <h1 className="h1">Login</h1>
        <p className="p">Mock login. Use +254712345678</p>

        <div className="spacer" />

        <form onSubmit={onSubmit}>
          <p className="p" style={{ marginBottom: 8 }}>
            Phone number
          </p>
          <input
            className="input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+2547xxxxxxxx"
          />
          {error ? <div className="error">{error}</div> : null}

          <div className="spacer" />
          <div style={{ display: "flex", justifyContent: "center" }}>
            <button className="btn" type="submit">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

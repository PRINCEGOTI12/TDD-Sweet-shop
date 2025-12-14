import React, { useState } from "react";

export default function Register({ onRegistered }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    setMessage(null);
    if (!username || !password) {
      setMessage("Please enter username and password");
      return;
    }

    // Always store locally only. Do NOT send registration data to the backend / MongoDB Atlas.
    try {
      localStorage.setItem(
        "registeredUser",
        JSON.stringify({ username, createdAt: Date.now() })
      );
      setMessage("Registered locally — you can now login");
      onRegistered && onRegistered();
    } catch (err) {
      setMessage("Registration failed locally");
    }
  };

  return (
    <form className="card register-form" onSubmit={submit}>
      <h2>Register</h2>
      {message && <div className="info">{message}</div>}

      <div className="form-grid">
        <label className="field">
          <div className="label-text">Username</div>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
          />
        </label>

        <label className="field">
          <div className="label-text">Password</div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </label>
      </div>

      <div className="actions">
        <button type="submit" className="primary">
          Register
        </button>
      </div>
    </form>
  );
}

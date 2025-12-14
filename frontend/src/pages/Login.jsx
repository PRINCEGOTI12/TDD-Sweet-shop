import React, { useState } from "react";
import { api } from "../api";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState(() => {
    try {
      const reg = localStorage.getItem("registeredUser");
      if (!reg) return "";
      const parsed = JSON.parse(reg);
      return parsed?.username || "";
    } catch (e) {
      return "";
    }
  });
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await api.post("/api/auth/login", { username, password });
      onLogin(res.data.token);
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <form className="card" onSubmit={submit}>
      <h2>Login</h2>
      {error && <div className="error">{error}</div>}
      <label>
        Username
        <input value={username} onChange={(e) => setUsername(e.target.value)} />
      </label>
      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      <button type="submit">Login</button>
    </form>
  );
}

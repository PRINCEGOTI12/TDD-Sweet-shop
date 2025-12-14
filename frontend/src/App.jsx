import React, { useState, useEffect } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Sweets from "./pages/Sweets";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [view, setView] = useState("sweets");

  useEffect(() => {
    setView(token ? "sweets" : "login");
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <div className="container">
      <header>
        <h1>Sweet Shop</h1>
        <nav>
          {token ? <button onClick={handleLogout}>Logout</button> : <></>}
          {!token && (
            <button onClick={() => setView("register")}>Register</button>
          )}
          {!token && <button onClick={() => setView("login")}>Login</button>}
          {token && <button onClick={() => setView("sweets")}>Sweets</button>}
        </nav>
      </header>

      <main>
        {view === "login" && (
          <Login
            onLogin={(t) => {
              setToken(t);
              localStorage.setItem("token", t);
            }}
          />
        )}
        {view === "register" && (
          <Register onRegistered={() => setView("login")} />
        )}
        {view === "sweets" && <Sweets token={token} />}
      </main>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { api, authHeader } from "../api";

function decodeRoleFromToken(token) {
  if (!token) return null;
  try {
    const payload = token.split(".")[1];
    const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    const obj = JSON.parse(json);
    return obj.role;
  } catch (e) {
    return null;
  }
}

export default function Sweets({ token }) {
  const [sweets, setSweets] = useState([]);
  const [error, setError] = useState(null);
  const [newSweet, setNewSweet] = useState({
    name: "",
    category: "",
    price: 0,
    quantity: 0,
  });

  const role = decodeRoleFromToken(token);

  useEffect(() => {
    fetchSweets();
  }, []);

  async function fetchSweets() {
    try {
      const res = await api.get("/api/sweets");
      setSweets(res.data);
    } catch (err) {
      setError("Unable to fetch sweets");
    }
  }

  async function purchase(id) {
    try {
      const res = await api.post(`/api/sweets/${id}/purchase`, null, {
        headers: authHeader(token),
      });
      setSweets(sweets.map((s) => (s.id === id ? res.data : s)));
    } catch (err) {
      setError("Purchase failed");
    }
  }

  async function addSweet() {
    try {
      const res = await api.post("/api/sweets", newSweet, {
        headers: authHeader(token),
      });
      setSweets([...sweets, res.data]);
      setNewSweet({ name: "", category: "", price: 0, quantity: 0 });
    } catch (err) {
      setError("Add failed");
    }
  }

  return (
    <div>
      <h2>Available Sweets</h2>
      {error && <div className="error">{error}</div>}
      <div className="grid">
        {sweets.map((s) => (
          <div key={s.id} className="card">
            <h3>{s.name}</h3>
            <div>Category: {s.category}</div>
            <div>Price: ${s.price}</div>
            <div>Stock: {s.quantity}</div>
            <button disabled={s.quantity <= 0} onClick={() => purchase(s.id)}>
              Purchase
            </button>
          </div>
        ))}
      </div>

      {role === "ADMIN" && (
        <div className="card">
          <h3>Add Sweet (Admin)</h3>
          <input
            placeholder="Name"
            value={newSweet.name}
            onChange={(e) => setNewSweet({ ...newSweet, name: e.target.value })}
          />
          <input
            placeholder="Category"
            value={newSweet.category}
            onChange={(e) =>
              setNewSweet({ ...newSweet, category: e.target.value })
            }
          />
          <input
            placeholder="Price"
            type="number"
            value={newSweet.price}
            onChange={(e) =>
              setNewSweet({ ...newSweet, price: parseFloat(e.target.value) })
            }
          />
          <input
            placeholder="Quantity"
            type="number"
            value={newSweet.quantity}
            onChange={(e) =>
              setNewSweet({ ...newSweet, quantity: parseInt(e.target.value) })
            }
          />
          <button onClick={addSweet}>Add Sweet</button>
        </div>
      )}
    </div>
  );
}

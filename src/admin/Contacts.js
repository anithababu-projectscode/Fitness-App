// src/admin/Contacts.jsx
import React, { useEffect, useState } from "react";
const API = "http://localhost:8000";

const Contacts = () => {
  const [items, setItems] = useState([]);

  const load = async () => {
    const res = await fetch(`${API}/contacts`);
    setItems(await res.json());
  };

  useEffect(() => load(), []);

  const del = async (id) => {
    if (!window.confirm("Delete message?")) return;
    await fetch(`${API}/contacts/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="container my-4">
      <h4>Contacts / Messages</h4>

      <div className="card p-3">
        <ul className="list-group">
          {items.map((it) => (
            <li className="list-group-item" key={it.id}>
              <strong>{it.name}</strong> – {it.email}
              <div className="text-muted small">{it.message}</div>

              <button
                className="btn btn-danger btn-sm mt-2"
                onClick={() => del(it.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Contacts;

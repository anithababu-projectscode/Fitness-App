// src/admin/Users.jsx
import React, { useEffect, useState } from "react";

const API = "http://localhost:8000";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  const load = async () => {
    const res = await fetch(`${API}/Register`);
    setUsers(await res.json());
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete user?")) return;
    await fetch(`${API}/Register/${id}`, { method: "DELETE" });
    load();
  };

  const startEdit = (user) => {
    setEditing(user.id);
    setForm({ ...user });
  };

  const saveEdit = async () => {
    await fetch(`${API}/Register/${editing}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    setEditing(null);
    load();
  };

  return (
    <div className="container my-4">
      <h4>Users</h4>
      <div className="card p-3">
        <table className="table table-sm">
          <thead>
            <tr><th>Username</th><th>Email</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td>
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => startEdit(u)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(u.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>


        {editing && (
          <div className="mt-3">
            <h6>Edit User</h6>
            <input className="form-control mb-2" value={form.username} onChange={(e)=>setForm({...form, username:e.target.value})} placeholder="username"/>
            <input className="form-control mb-2" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} placeholder="email"/>
            <input className="form-control mb-2" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} placeholder="password"/>
            <div className="d-flex gap-2">
              <button className="btn btn-success" onClick={saveEdit}>Save</button>
              <button className="btn btn-secondary" onClick={()=>setEditing(null)}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Users;

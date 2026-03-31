// src/admin/Services.jsx
import React, { useEffect, useState } from "react";
const API = "http://localhost:8000";

const Services = () => {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [editingId, setEditingId] = useState(null);

  const load = async () => {
    const res = await fetch(`${API}/services`);
    setItems(await res.json());
  };
  useEffect(()=>{load()},[]);

  const save = async () => {
    if (editingId) {
      await fetch(`${API}/services/${editingId}`, { method: "PUT", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(form) });
    } else {
      await fetch(`${API}/services`, { method: "POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(form) });
    }
    setForm({ title:"", description:"" });
    setEditingId(null);
    load();
  };

  const startEdit = (it) => { setEditingId(it.id); setForm(it); };
  const del = async (id) => { if(!window.confirm("Delete?")) return; await fetch(`${API}/services/${id}`, {method:"DELETE"}); load(); };

  return (
    <div className="container my-4">
      <h4>Services</h4>
      <div className="card p-3">
        <ul className="list-group mb-3">
          {items.map(it => <li className="list-group-item d-flex justify-content-between align-items-center" key={it.id}>
            <div>
              <strong>{it.title}</strong><div className="small text-muted">{it.description}</div>
            </div>
            <div>
              <button className="btn btn-sm btn-outline-primary me-2" onClick={()=>startEdit(it)}>Edit</button>
              <button className="btn btn-sm btn-outline-danger" onClick={()=>del(it.id)}>Delete</button>
            </div>
          </li>)}
        </ul>

        <div>
          <input className="form-control mb-2" placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
          <input className="form-control mb-2" placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
          <div className="d-flex gap-2">
            <button className="btn btn-success" onClick={save}>Save</button>
            <button className="btn btn-secondary" onClick={()=>{setForm({title:"",description:""}); setEditingId(null);}}>Clear</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;

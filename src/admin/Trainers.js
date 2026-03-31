// src/admin/Trainers.jsx
import React, { useEffect, useState } from "react";

const API = "http://localhost:8000";

const defaultTrainer = {
  title: "",
  level: "",
  description: "",
  image: "",
  fullDetails: "",
  workoutPlan: [],
  videos: []
};

const Trainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(defaultTrainer);

  const load = async () => {
    const res = await fetch(`${API}/personal`);
    setTrainers(await res.json());
  };

  useEffect(() => { load(); }, []);

  const startAdd = () => { setEditing("new"); setForm(defaultTrainer); };
  const startEdit = (t) => { setEditing(t.id); setForm(t); };

  const save = async () => {
    if (editing === "new") {
      // POST expects unique id — json-server auto assigns numeric id, but your db uses string ids.
      // We'll POST and let json-server generate id; if you need string ids, generate before posting.
      await fetch(`${API}/personal`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch(`${API}/personal/${editing}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setEditing(null);
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete trainer?")) return;
    await fetch(`${API}/personal/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center">
        <h4>Trainers</h4>
        <button className="btn btn-sm btn-primary" onClick={startAdd}>Add Trainer</button>
      </div>

      <div className="row mt-3 g-3">
        {trainers.map(t => (
          <div className="col-md-4" key={t.id}>
            <div className="card h-100">
              <img src={t.image} alt={t.title} className="card-img-top" style={{height:160, objectFit:"cover"}} />
              <div className="card-body">
                <h5 className="card-title">{t.title}</h5>
                <p className="text-muted">{t.level}</p>
                <div className="d-flex gap-2">
                  <button className="btn btn-sm btn-outline-primary" onClick={()=>startEdit(t)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={()=>handleDelete(t.id)}>Delete</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="card p-3 mt-4">
          <h5>{editing === "new" ? "Add Trainer" : "Edit Trainer"}</h5>

          <input className="form-control mb-2" placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
          <input className="form-control mb-2" placeholder="Level" value={form.level} onChange={e=>setForm({...form, level:e.target.value})} />
          <input className="form-control mb-2" placeholder="Image path or URL (e.g. /assets/one.jpg)" value={form.image} onChange={e=>setForm({...form, image:e.target.value})} />
          <textarea className="form-control mb-2" placeholder="Short description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
          <textarea className="form-control mb-2" placeholder="Full details" value={form.fullDetails} onChange={e=>setForm({...form, fullDetails:e.target.value})} />

          <div className="mb-2">
            <label className="form-label">Videos (comma separated YouTube embed URLs)</label>
            <input className="form-control" value={ (form.videos || []).join(",") } onChange={e=>setForm({...form, videos: e.target.value ? e.target.value.split(",").map(s=>s.trim()) : [] })} />
          </div>

          <div className="d-flex gap-2">
            <button className="btn btn-success" onClick={save}>Save</button>
            <button className="btn btn-secondary" onClick={()=>setEditing(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Trainers;

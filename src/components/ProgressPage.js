// src/pages/ProgressPage.jsx
import React, { useEffect, useState } from "react";
import ProgressChart from "../components/ProgressChart";

export default function ProgressPage() {
  const [weight, setWeight] = useState("");
  const [minutes, setMinutes] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const saveProgress = async () => {
    if (!user) return alert("Please login");
    const payload = { userId: user.id, date: new Date().toISOString().slice(0,10), weight: Number(weight), workoutMinutes: Number(minutes) };

    // Save to JSON server
    try {
      const res = await fetch("http://localhost:8000/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Failed");
      alert("Saved progress");
      setWeight(""); setMinutes("");
    } catch (err) {
      console.error(err);
      alert("Save failed");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-success">Your Progress</h2>

      <div className="row">
        <div className="col-md-6">
          <div className="card p-3 mb-3">
            <label>Weight (kg)</label>
            <input className="form-control mb-2" value={weight} onChange={e=>setWeight(e.target.value)} />
            <label>Workout Minutes</label>
            <input className="form-control mb-2" value={minutes} onChange={e=>setMinutes(e.target.value)} />
            <button className="btn btn-primary" onClick={saveProgress}>Save</button>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card p-3">
            <h5>History</h5>
            <ProgressChart />
          </div>
        </div>
      </div>
    </div>
  );
}

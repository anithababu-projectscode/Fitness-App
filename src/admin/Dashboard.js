// src/admin/Dashboard.jsx
import React, { useEffect, useState } from "react";

const API = "http://localhost:8000";

const Dashboard = () => {
  const [counts, setCounts] = useState({});
  const [topTrainer, setTopTrainer] = useState(null);

  useEffect(() => {
    const load = async () => {
      const [usersRes, trainersRes, servicesRes, contactsRes] = await Promise.all([
        fetch(`${API}/Register`),
        fetch(`${API}/personal`),
        fetch(`${API}/services`),
        fetch(`${API}/contacts`)
      ]);
      const [users, trainers, services, contacts] = await Promise.all([usersRes.json(), trainersRes.json(), servicesRes.json(), contactsRes.json()]);
      setCounts({
        users: users.length,
        trainers: trainers.length,
        services: services.length,
        contacts: contacts.length
      });

      // placeholder: pick first trainer as "top"
      setTopTrainer(trainers[0] || null);
    };

    load().catch(console.error);
  }, []);

  return (
    <div className="container my-4">
      <h3 className="mb-3">Admin Dashboard</h3>

      <div className="row g-3">
        <div className="col-md-3">
          <div className="card p-3">
            <h6>Users</h6>
            <h4>{counts.users ?? "0"}</h4>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-3">
            <h6>Trainers</h6>
            <h4>{counts.trainers ?? "0"}</h4>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-3">
            <h6>Services</h6>
            <h4>{counts.services ?? "0"}</h4>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-3">
            <h6>Contacts</h6>
            <h4>{counts.contacts ?? "0"}</h4>
          </div>
        </div>
      </div>

      <div className="card mt-4 p-3">
        <h5>Featured Trainer</h5>
        {topTrainer ? (
          <div className="d-flex gap-3 align-items-center">
            <img src={topTrainer.image} alt={topTrainer.title} style={{ width: 120, height: 80, objectFit: "cover" }} />
            <div>
              <div><strong>{topTrainer.title}</strong></div>
              <div className="text-muted">{topTrainer.level}</div>
            </div>
          </div>
        ) : (
          <div>No trainers</div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

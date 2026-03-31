import React from "react";
import { useParams, useNavigate } from "react-router-dom";

function TrainerStart() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>
        ← Back to Details
      </button>

      <h2 className="text-center">Start Training Session</h2>
      <p className="text-center text-muted">Trainer ID: {id}</p>

      <div className="alert alert-info mt-4">
        This is your training screen. You can add:
        <ul>
          <li>Workout timer</li>
          <li>Video tutorial player</li>
          <li>Step-by-step workout routine</li>
          <li>Progress tracker</li>
        </ul>
      </div>

      <div className="text-center mt-4">
        <button className="btn btn-primary me-3">Start Timer</button>
        <button className="btn btn-success">Play Tutorial</button>
      </div>
    </div>
  );
}

export default TrainerStart;

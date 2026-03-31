import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function WorkoutSession() {
  const { id } = useParams();
  const [trainer, setTrainer] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8000/personal/${id}`)
      .then(res => res.json())
      .then(data => setTrainer(data));
  }, [id]);

  if (!trainer) return <p>Loading...</p>;

  return (
    <div className="container py-5">
      <Link to={`/personal/${id}/start`} className="btn btn-secondary mb-3">
        ← Back
      </Link>

      <h2 className="text-center">{trainer.title} – Workout Session</h2>

      <div className="mt-4">
        {trainer.workoutPlan.map((phase, index) => (
          <div key={index} className="card mb-3">
            <div className="card-header bg-success text-white">{phase.phase}</div>
            <div className="card-body">
              <ul>
                {phase.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center">
        <h4>Tutorial Videos</h4>
        {trainer.videos.map((v, index) => (
          <div key={index} className="mb-3">
            <iframe
              width="560"
              height="315"
              src={v}
              title="Workout Video"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WorkoutSession;

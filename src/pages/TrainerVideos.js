import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function TrainerVideos() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trainer, setTrainer] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8000/personal/${id}`)
      .then(res => res.json())
      .then(data => setTrainer(data));
  }, [id]);

  if (!trainer) return <h2 className="text-center mt-5">Loading...</h2>;

  return (
    <div className="container mt-4">
      <h2 className="text-success text-center">{trainer.title} - Video Sessions</h2>
      <p className="text-center text-muted">{trainer.description}</p>

      {/* Workout Plan Section */}
      {trainer.workoutPlan && trainer.workoutPlan.length > 0 && (
        <div className="card p-3 shadow mb-4">
          <h4 className="mb-3 text-primary">Workout Breakdown</h4>

          {trainer.workoutPlan.map((section, index) => (
            <div key={index} className="mb-3">
              <h5 className="text-warning">{section.phase}</h5>
              <ul>
                {section.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Video Section */}
      <div className="row">
        {trainer.videos.map((url, index) => (
          <div className="col-md-6 mb-4" key={index}>
            <div className="card shadow">
              <iframe
                width="100%"
                height="300"
                src={url}
                title="Training Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ borderRadius: "10px" }}
              ></iframe>
            </div>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="text-center mt-4">
        <button
          className="btn btn-success me-3"
          onClick={() => navigate(`/personal/${trainer.id}/start`)}
        >
          Book Trainer
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => navigate("/personal")}
        >
          Back to All Trainers
        </button>
      </div>
    </div>
  );
}

export default TrainerVideos;

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function SessionVideos() {
  const { id } = useParams();
  const [trainer, setTrainer] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8000/personal/${id}`)
      .then(res => res.json())
      .then(data => setTrainer(data));
  }, [id]);

  if (!trainer) return <h2>Loading...</h2>;

  return (
    <div className="container mt-4">
      <h2>{trainer.title} - Videos</h2>

      <div className="row mt-3">
        {trainer.videos.map((url, index) => (
          <div className="col-md-6 mb-4" key={index}>
            <iframe
              width="100%"
              height="315"
              src={url}
              title="Training Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SessionVideos;

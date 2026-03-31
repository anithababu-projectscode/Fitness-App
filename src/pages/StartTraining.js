// import React, { useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";

// export default function StartTraining() {
//   const { id } = useParams();
//   const [trainer, setTrainer] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let mounted = true;
//     const fetchTrainer = async () => {
//       try {
//         const res = await fetch(`http://localhost:8000/personal/${id}`);
//         const data = await res.json();
//         if (mounted) setTrainer(data);
//       } catch (err) {
//         console.error(err);
//         if (mounted) setTrainer(null);
//       } finally {
//         if (mounted) setLoading(false);
//       }
//     };
//     fetchTrainer();
//     return () => (mounted = false);
//   }, [id]);

//   if (loading) return <h4 className="text-center mt-5">Preparing session...</h4>;
//   if (!trainer) return <h4 className="text-center mt-5 text-danger">Trainer not found</h4>;

//   return (
//     <div className="container py-5">
//       <Link to={`/personal/${id}`} className="btn btn-secondary mb-3">
//         ← Back to Details
//       </Link>

//       <div className="card p-4 shadow-sm">
//         <h3>Start: {trainer.title}</h3>
//         <p className="text-muted">{trainer.description}</p>

//         <div className="alert alert-success">
//           This is a placeholder Start Training screen. You can add a timer, step-by-step routine, or video-led session here.
//         </div>

//         <div className="d-flex gap-2">
//           <button className="btn btn-success">Begin Session</button>
//           <button className="btn btn-outline-secondary">Save For Later</button>
//         </div>
//       </div>
//     </div>
//   );
// }
/////////////////////////////
import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

function StartTraining() {
  const { id } = useParams();
  const [trainer, setTrainer] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:8000/personal/${id}`)
      .then(res => res.json())
      .then(data => setTrainer(data));
  }, [id]);

  const handleBeginSession = () => {
    navigate(`/personal/${id}/workout`);
  };

  const handleSaveForLater = () => {
    let saved = JSON.parse(localStorage.getItem("savedSessions")) || [];
    if (!saved.find(t => t.id === trainer.id)) {
      saved.push({ id: trainer.id, title: trainer.title });
      localStorage.setItem("savedSessions", JSON.stringify(saved));
      alert("Training session saved!");
    } else {
      alert("Already saved!");
    }
  };

  if (!trainer) return <p>Loading...</p>;

  return (
    <div className="container py-5">
      <Link to={`/personal`} className="btn btn-secondary mb-3">
        ← Back to List
      </Link>

      <h2 className="text-center mb-2">Start: {trainer.title}</h2>
      <p className="text-center text-muted">{trainer.description}</p>

      <div className="alert alert-success mt-4">
        This is the Start Training page. You can add a timer, videos, or step-by-step routine later.
      </div>

      <div className="text-center mt-4">
        <button className="btn btn-success me-3" onClick={handleBeginSession}>
          Begin Session
        </button>

        <button className="btn btn-outline-primary" onClick={handleSaveForLater}>
          Save For Later
        </button>
      </div>
    </div>
  );
}

export default StartTraining;

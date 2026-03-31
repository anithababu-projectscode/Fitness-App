// import React, { useEffect, useState } from "react";
// import { useParams, Link, useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./TrainerDetails.css";

// function TrainerDetails() {
//   const { id } = useParams();
//   const [trainer, setTrainer] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     let mounted = true;
//     const fetchTrainer = async () => {
//       try {
//         const res = await fetch(`http://localhost:8000/personal/${id}`);
//         if (!res.ok) {
//           setTrainer(null);
//           return;
//         }
//         const data = await res.json();
//         if (mounted) setTrainer(data);
//       } catch (error) {
//         console.error("Error fetching trainer:", error);
//         if (mounted) setTrainer(null);
//       } finally {
//         if (mounted) setLoading(false);
//       }
//     };

//     fetchTrainer();
//     return () => (mounted = false);
//   }, [id]);

//   if (loading) return <h4 className="text-center mt-5">Loading trainer...</h4>;
//   if (!trainer) return <h4 className="text-center text-danger mt-5">Trainer not found</h4>;

//   return (
//     <div className="container py-5">
//       <Link to="/" className="btn btn-secondary mb-3">
//         ← Back
//       </Link>

//       <div className="card shadow-sm p-3">
//         <div className="row g-0">
//           <div className="col-md-5 d-flex align-items-center justify-content-center p-3">
//             <img src={trainer.image} alt={trainer.title} className="detail-image" />
//           </div>
//           <div className="col-md-7">
//             <div className="card-body">
//               <h2 className="text-success">{trainer.title}</h2>
//               <p className="text-muted">{trainer.level}</p>
//               <p>{trainer.fullDetails}</p>

//               <h5 className="mt-3">Workout Plan</h5>
//               {trainer.workoutPlan && trainer.workoutPlan.length > 0 ? (
//                 trainer.workoutPlan.map((phase, idx) => (
//                   <div key={idx} className="mb-2">
//                     <strong>{phase.phase}</strong>
//                     <ul>
//                       {phase.items.map((it, i) => (
//                         <li key={i}>{it}</li>
//                       ))}
//                     </ul>
//                   </div>
//                 ))
//               ) : (
//                 <p className="text-muted">No plan available.</p>
//               )}

//               <div className="mt-3">
//                 <button
//                   className="btn btn-success me-2"
//                   onClick={() => navigate(`/personal/${trainer.id}/start`)}
//                 >
//                   Start Training
//                 </button>

//                 <a className="btn btn-outline-secondary" href={`#videos-${trainer.id}`}>
//                   View Videos
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Videos Section */}
//         <div id={`videos-${trainer.id}`} className="mt-4 p-3">
//           <h5>Tutorial Videos</h5>
//           <div className="row">
//             {trainer.videos && trainer.videos.length > 0 ? (
//               trainer.videos.map((v, idx) => (
//                 <div key={idx} className="col-md-6 mb-3">
//                   <div className="ratio ratio-16x9">
//                     <iframe
//                       src={v}
//                       title={`video-${idx}`}
//                       frameBorder="0"
//                       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                       allowFullScreen
//                     ></iframe>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <p className="text-muted">No videos available.</p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default TrainerDetails;
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function TrainerDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trainer, setTrainer] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8000/personal/${id}`)
      .then((res) => res.json())
      .then((data) => setTrainer(data));
  }, [id]);

  if (!trainer) return <h2 className="text-center mt-5">Loading...</h2>;

  return (
    <div className="container mt-4">
      <h2>{trainer.title}</h2>
      <p>{trainer.fullDetails}</p>

      <button
        className="btn btn-success"
        onClick={() => navigate(`/personal/${id}/start`)}
      >
        Book Session
      </button>

      <button
        className="btn btn-primary ms-2"
        onClick={() => navigate(`/personal/${id}/videos`)}
      >
        Watch Videos
      </button>
    </div>
  );
}

export default TrainerDetails;

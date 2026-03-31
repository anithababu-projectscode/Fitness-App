// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// function SavedSessions() {
//   const [saved, setSaved] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const savedTrainers = JSON.parse(localStorage.getItem("savedTrainers")) || [];
//     setSaved(savedTrainers);
//   }, []);

//   const handleStart = (id) => {
//     navigate(`/personal/${id}/start`);
//   };

//   const handleRemove = (id) => {
//     const filtered = saved.filter(trainer => trainer.id !== id);
//     setSaved(filtered);
//     localStorage.setItem("savedTrainers", JSON.stringify(filtered));
//   };

//   if (saved.length === 0) return <p className="text-center mt-5">No saved sessions yet.</p>;

//   return (
//     <div className="container mt-5">
//       <h2 className="text-center mb-4 text-success">Saved Sessions</h2>

//       <div className="row">
//         {saved.map((trainer) => (
//           <div className="col-md-4 mb-4" key={trainer.id}>
//             <div className="card shadow-sm h-100">
//               <img
//                 src={trainer.image || "/images/trainers/default.jpg"}
//                 alt={trainer.title}
//                 className="card-img-top"
//                 style={{ height: "250px", objectFit: "cover" }}
//               />
//               <div className="card-body">
//                 <h5 className="card-title">{trainer.title}</h5>

//                 <button
//                   className="btn btn-success me-2"
//                   onClick={() => handleStart(trainer.id)}
//                 >
//                   Begin Session
//                 </button>

//                 <button
//                   className="btn btn-outline-danger"
//                   onClick={() => handleRemove(trainer.id)}
//                 >
//                   Remove
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default SavedSessions;
import React, { useEffect, useState } from "react";

const SavedSessions = () => {
  const [savedTrainers, setSavedTrainers] = useState([]);

  // Load saved trainers from localStorage on component mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("savedTrainers")) || [];
    setSavedTrainers(saved);
  }, []);

  // Remove a trainer from saved list
  const handleRemove = (id) => {
    const updated = savedTrainers.filter((t) => t.id !== id);
    setSavedTrainers(updated);
    localStorage.setItem("savedTrainers", JSON.stringify(updated));
  };

  return (
    <div className="container my-4">
      <h2>Saved Sessions</h2>
      {savedTrainers.length === 0 ? (
        <p>No saved sessions yet.</p>
      ) : (
        <div className="row">
          {savedTrainers.map((trainer) => (
            <div className="col-md-4 mb-4" key={trainer.id}>
              <div className="card h-100 shadow-sm">
                {/* <img
                  src={trainer.image || "/assets/one.jpg"}
                  alt={trainer.title}
                  className="card-img-top"
                  style={{ height: "250px", objectFit: "cover" }}
                /> */}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{trainer.title}</h5>
                  {/* <p className="card-text">
                    {trainer.description}
                  </p> */}
                  
                  <button
                    className="btn btn-danger mt-auto"
                    onClick={() => handleRemove(trainer.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedSessions;


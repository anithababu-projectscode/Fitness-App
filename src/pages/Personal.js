
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";

// function Personal() {
//   const [trainers, setTrainers] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetch("http://localhost:8000/personal")
//       .then(res => res.json())
//       .then(data => setTrainers(data));
//   }, []);

//   const handleBook = (trainerId) => {
//     navigate(`/personal/${trainerId}/book`);
//   };

//   const handleStart = (id) => {
//     const booked = localStorage.getItem("bookedTrainer");

//     if (parseInt(booked) !== id) {
//       alert("You must book this trainer before starting the session!");
//       navigate(`/personal/${id}/book`);
//       return;
//     }

//     navigate(`/personal/${id}/start`);
//   };

//   return (
//     <div className="container mt-5">
//       <h2 className="text-success text-center mb-4">Personal Trainers</h2>
//       <div className="row">
//         {trainers.map(trainer => (
//           <div className="col-md-4 mb-4" key={trainer.id}>
//             <div className="card h-100 shadow-sm">
//               <img
//                 src={trainer.image}
//                 alt={trainer.title}
//                 className="card-img-top"
//                 style={{ height: "250px", objectFit: "cover" }}
//               />
//               <div className="card-body">
//                 <h5>{trainer.title}</h5>
//                 <p className="text-muted">{trainer.description}</p>

//                 <button
//                   className="btn btn-success w-100"
//                   onClick={() => handleBook(trainer.id)}
//                 >
//                   Book Trainer
//                 </button>

//                 <button
//                   className="btn btn-primary w-100 mt-2"
//                   onClick={() => handleStart(trainer.id)}
//                 >
//                   Begin Session
//                 </button>

//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Personal;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Personal() {
  const [trainers, setTrainers] = useState([]);
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8000/personal")
      .then(res => res.json())
      .then(data => setTrainers(data));
  }, []);

  const handleBook = (trainerId) => {
    navigate(`/personal/${trainerId}/book`);
  };

  const handleStart = (id) => {
    const booked = localStorage.getItem("bookedTrainer");

    if (parseInt(booked) !== id) {
      alert("You must book this trainer before starting the session!");
      navigate(`/personal/${id}/book`);
      return;
    }

    navigate(`/personal/${id}/start`);
  };

  // Filtered trainers
  const filteredTrainers = trainers.filter((trainer) => {
    const matchesName = trainer.title.toLowerCase().includes(search.toLowerCase());
    const matchesLevel = levelFilter ? trainer.level.toLowerCase() === levelFilter.toLowerCase() : true;
    return matchesName && matchesLevel;
  });

  return (
    <div className="container mt-5">
      <h2 className="text-success text-center mb-4">Personal Trainers</h2>

      {/* Search & Filter */}
      <div className="row mb-3">
        <div className="col-md-6 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search by trainer name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-6 mb-2">
          <select
            className="form-control"
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
          >
            <option value="">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
            <option value="expert">Expert</option>
          </select>
        </div>
      </div>

      <div className="row">
        {filteredTrainers.length > 0 ? (
          filteredTrainers.map(trainer => (
            <div className="col-md-4 mb-4" key={trainer.id}>
              <div className="card h-100 shadow-sm">
                <img
                  src={trainer.image}
                  alt={trainer.title}
                  className="card-img-top"
                  style={{ height: "250px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5>{trainer.title}</h5>
                  <p className="text-muted">{trainer.description}</p>

                  {/* <button
                    className="btn btn-success w-100"
                    onClick={() => handleBook(trainer.id)}
                  >
                    Book Trainer
                  </button> */}

                  <button
                    className="btn btn-primary w-100 mt-2"
                    onClick={() => handleStart(trainer.id)}
                  >
                    Begin Session
                  </button>

                  {/* <button style={{marginTop:"10px"}}
  className="btn btn-success w-100 mb-2"
  onClick={() => navigate(`/personal/${trainer.id}/profile`)}
>
  View Profile
</button> */}

                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-danger">No trainers found.</p>
        )}
      </div>
    </div>
  );
}

export default Personal;

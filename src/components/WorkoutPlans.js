// // src/pages/WorkoutPlans.jsx
// import React, { useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";

// export default function WorkoutPlans() {
//   const { level } = useParams();
//   const [plans, setPlans] = useState([]);

//   useEffect(() => {
//     // Normalize level to match JSON
//     const fixedLevel = level.charAt(0).toUpperCase() + level.slice(1).toLowerCase();

//     fetch(`http://localhost:8000/workoutPlans?level=${fixedLevel}`)
//       .then(res => res.json())
//       .then(data => setPlans(data))
//       .catch(err => console.error("Error loading workout plans:", err));
//   }, [level]);

//   if (!plans.length)
//     return (
//       <div className="container mt-4">
//         <h3>No workout plans found for {level}.</h3>
//       </div>
//     );

//   return (
//     <div className="container mt-4">
//       <h2 className="text-center text-primary">{level} Workout Plans</h2>

//       {plans.map(plan => (
//         <div key={plan.id} className="card p-3 mb-3">
//           <h4>{plan.title}</h4>

//           {plan.sessions.map((session, index) => (
//             <div key={index} className="mb-3">
//               <strong>{session.day}</strong>
//               <ul>
//                 {session.items.map((item, idx2) => (
//                   <li key={idx2}>{item}</li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </div>
//       ))}

//       <Link to="/UserDashboard" className="btn btn-secondary mt-3">
//         Back to Dashboard
//       </Link>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function WorkoutPlans() {
  const { level } = useParams();
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    const normalizedLevel = level.charAt(0).toUpperCase() + level.slice(1).toLowerCase();

    fetch(`http://localhost:8000/workoutPlans?level=${normalizedLevel}`)
      .then(res => res.json())
      .then(data => setPlans(data))
      .catch(err => console.error("Error loading workout plans:", err));
  }, [level]);

  if (!plans.length)
    return (
      <div className="container mt-4">
        <h3>No workout plans found for {level}.</h3>
        <Link to="/UserDashboard" className="btn btn-secondary mt-3">
          Back to Dashboard
        </Link>
      </div>
    );

  return (
    <div className="container mt-4">
      <h2 className="text-center text-primary">{level} Workout Plans</h2>

      {plans.map(plan => (
        <div key={plan.id} className="card p-3 mb-3">
          <h4>{plan.title}</h4>
          {plan.sessions.map((session, idx) => (
            <div key={idx} className="mb-3">
              <strong>{session.day}</strong>
              <ul>
                {session.items.map((item, i2) => (
                  <li key={i2}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}

      <Link to="/UserDashboard" className="btn btn-secondary mt-3">
        Back to Dashboard
      </Link>
    </div>
  );
}

// // src/pages/DietPlans.jsx
// import React, { useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";

// export default function DietPlans() {
//   const { level } = useParams();
//   const [plan, setPlan] = useState(null);

//   useEffect(() => {
//     const fixedLevel = level.charAt(0).toUpperCase() + level.slice(1).toLowerCase();

//     fetch(`http://localhost:8000/dietPlans?level=${fixedLevel}`)
//       .then(res => res.json())
//       .then(data => setPlan(data[0]))
//       .catch(err => console.error("Error loading diet plans:", err));
//   }, [level]);

//   if (!plan)
//     return (
//       <div className="container mt-4">
//         <h3>No diet plan found for {level}.</h3>
//       </div>
//     );

//   return (
//     <div className="container mt-4">
//       <h2 className="text-center text-primary">{level} Diet Plan</h2>
//       <p>{plan.description}</p>

//       {plan.meals.map((meal, idx) => (
//         <div key={idx} className="card p-3 mb-3">
//           <h5>{meal.name}</h5>
//           <ul>
//             {meal.items.map((item, i2) => (
//               <li key={i2}>{item}</li>
//             ))}
//           </ul>
//         </div>
//       ))}

//       <p><strong>Notes:</strong> {plan.notes}</p>

//       <Link to="/UserDashboard" className="btn btn-secondary mt-3">
//         Back to Dashboard
//       </Link>
//     </div>
//   );
// }
// src/pages/DietPlans.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function DietPlans() {
  const { level } = useParams();
  const [dietPlan, setDietPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Normalize level to match your JSON
    const normalizedLevel = level.charAt(0).toUpperCase() + level.slice(1).toLowerCase();

    fetch("http://localhost:8000/dietPlans") // Fetch all diet plans
      .then((res) => res.json())
      .then((data) => {
        // Find the plan for the requested level
        const plan = data.find((p) => p.level === normalizedLevel);
        setDietPlan(plan || null);
      })
      .catch((err) => console.error("Error fetching diet plans:", err))
      .finally(() => setLoading(false));
  }, [level]);

  if (loading) return <div className="container mt-4">Loading...</div>;

  if (!dietPlan)
    return (
      <div className="container mt-4">
        <h3>No diet plan found for {level}</h3>
        <Link to="/UserDashboard" className="btn btn-secondary mt-3">
          Back to Dashboard
        </Link>
      </div>
    );

  return (
    <div className="container mt-4">
      <h2 className="text-center text-primary">{dietPlan.level} Diet Plan</h2>
      <p className="text-center">{dietPlan.description}</p>

      {dietPlan.meals.length > 0 ? (
        dietPlan.meals.map((meal, idx) => (
          <div key={idx} className="card p-3 mb-3">
            <h5>{meal.name}</h5>
            <ul>
              {meal.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))
      ) : (
        <p>No specific meals listed. {dietPlan.notes}</p>
      )}

      {dietPlan.notes && <p className="mt-3"><strong>Notes:</strong> {dietPlan.notes}</p>}

      <Link to="/UserDashboard" className="btn btn-secondary mt-3">
        Back to Dashboard
      </Link>
    </div>
  );
}

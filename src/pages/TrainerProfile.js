// import React, { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";

// function TrainerProfile() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [trainer, setTrainer] = useState(null);
//   const [reviews, setReviews] = useState([]);
//   const [user, setUser] = useState(null);

//   const [form, setForm] = useState({
//     userName: "",
//     userEmail: "",
//     date: "",
//     time: ""
//   });

//   // Load trainer info
//   useEffect(() => {
//     fetch("http://localhost:8000/personal")
//       .then(res => res.json())
//       .then(data => {
//         const selectedTrainer = data.find(t => String(t.id) === String(id));
//         if (!selectedTrainer) {
//           alert("Trainer not found");
//           navigate("/personal");
//         } else {
//           setTrainer(selectedTrainer);
//         }
//       })
//       .catch(err => console.error(err));
//   }, [id, navigate]);

//   // Load logged-in user
//   useEffect(() => {
//     const u = JSON.parse(localStorage.getItem("user"));
//     if (u) {
//       setUser(u);
//       setForm(prev => ({
//         ...prev,
//         userName: u.username,
//         userEmail: u.email
//       }));
//     }
//   }, []);

//   // Load reviews for this trainer
//   useEffect(() => {
//     fetch("http://localhost:8000/bookings")
//       .then(res => res.json())
//       .then(data => {
//         const trainerReviews = data.filter(
//           b => b.trainerId === id && b.userName
//         );
//         setReviews(trainerReviews);
//       });
//   }, [id]);

//   // Handle booking
//   const handleBooking = async e => {
//     e.preventDefault();
//     if (!trainer) return alert("Trainer not loaded");

//     // Check if user already has an active booking
//     const res = await fetch(`http://localhost:8000/bookings?userEmail=${user.email}`);
//     const bookings = await res.json();
//     const activeBooking = bookings.find(b => b.userEmail === user.email);

//     if (activeBooking) {
//       alert("You already have an active booking. Cannot book another trainer.");
//       return;
//     }

//     const bookingData = {
//       trainerId: trainer.id,
//       trainerName: trainer.title,
//       userName: form.userName,
//       userEmail: form.userEmail,
//       date: form.date,
//       time: form.time
//     };

//     try {
//       const res = await fetch("http://localhost:8000/bookings", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(bookingData)
//       });

//       if (!res.ok) throw new Error("Booking failed");

//       alert("Booking successful!");
//       navigate(`/personal/${trainer.id}/start`);
//     } catch (err) {
//       console.error(err);
//       alert("Booking failed. Try again.");
//     }
//   };

//   if (!trainer) return <div className="text-center py-5">Loading...</div>;

//   return (
//     <div className="container my-5">
//       <h2 className="text-success text-center">{trainer.title}</h2>
//       <p className="text-center">{trainer.description}</p>

//       <div className="row mt-4">
//         <div className="col-md-6">
//           <img
//             src={trainer.image}
//             alt={trainer.title}
//             className="img-fluid rounded shadow-sm"
//           />
//         </div>
//         <div className="col-md-6">
//           <h5>Full Details:</h5>
//           <p>{trainer.fullDetails}</p>

//           <h5>Workout Plan:</h5>
//           {trainer.workoutPlan.map((phase, idx) => (
//             <div key={idx} className="mb-3">
//               <strong>{phase.phase}</strong>
//               <ul>
//                 {phase.items.map((item, i) => (
//                   <li key={i}>{item}</li>
//                 ))}
//               </ul>
//             </div>
//           ))}

//           <h5>Videos:</h5>
//           {trainer.videos.map((vid, i) => (
//             <div key={i} className="mb-3">
//               <iframe
//                 width="100%"
//                 height="200"
//                 src={vid}
//                 title={`Video ${i}`}
//                 frameBorder="0"
//                 allowFullScreen
//               ></iframe>
//             </div>
//           ))}

//           <h5 className="mt-4">Book This Trainer:</h5>
//           <form onSubmit={handleBooking}>
//             <label>Name</label>
//             <input
//               type="text"
//               className="form-control mb-2"
//               value={form.userName}
//               readOnly
//             />
//             <label>Email</label>
//             <input
//               type="email"
//               className="form-control mb-2"
//               value={form.userEmail}
//               readOnly
//             />
//             <label>Date</label>
//             <input
//               type="date"
//               className="form-control mb-2"
//               required
//               onChange={e => setForm(prev => ({ ...prev, date: e.target.value }))}
//             />
//             <label>Time</label>
//             <input
//               type="time"
//               className="form-control mb-2"
//               required
//               onChange={e => setForm(prev => ({ ...prev, time: e.target.value }))}
//             />
//             <button type="submit" className="btn btn-success w-100 mt-2">
//               Confirm Booking
//             </button>
//           </form>
//         </div>
//       </div>

//       <div className="mt-5">
//         <h4>Reviews:</h4>
//         {reviews.length ? (
//           reviews.map((rev, i) => (
//             <div key={i} className="border p-2 mb-2 rounded">
//               <strong>{rev.userName}:</strong> {rev.comments || "Great session!"}
//             </div>
//           ))
//         ) : (
//           <p>No reviews yet.</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default TrainerProfile;
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function TrainerProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trainer, setTrainer] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({
    userName: "",
    userEmail: "",
    date: "",
    time: ""
  });

  const [activeBooking, setActiveBooking] = useState(null);
  const [courseEnded, setCourseEnded] = useState(false);

  // Load trainer info
  useEffect(() => {
    fetch("http://localhost:8000/personal")
      .then(res => res.json())
      .then(data => {
        const selectedTrainer = data.find(t => String(t.id) === String(id));
        if (!selectedTrainer) {
          alert("Trainer not found");
          navigate("/personal");
        } else {
          setTrainer(selectedTrainer);
        }
      })
      .catch(err => console.error(err));
  }, [id, navigate]);

  // Load user
  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user"));
    if (u) {
      setUser(u);
      setForm(prev => ({
        ...prev,
        userName: u.username,
        userEmail: u.email
      }));
    }
  }, []);

  // Load user bookings
  useEffect(() => {
    if (!user) return;
    fetch(`http://localhost:8000/bookings?userEmail=${user.email}`)
      .then(res => res.json())
      .then(data => {
        if (!data.length) return;

        // Find active booking
        const latest = data.sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        )[0];

        const startDate = new Date(latest.date);
        const durationDays = latest.duration ? parseInt(latest.duration) : 30;
        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + durationDays);

        if (new Date() > endDate) {
          setCourseEnded(true);
        } else {
          setCourseEnded(false);
          setActiveBooking(latest);
        }
      });
  }, [user]);

  // Load reviews for this trainer
  useEffect(() => {
    fetch("http://localhost:8000/bookings")
      .then(res => res.json())
      .then(data => {
        const trainerReviews = data.filter(
          b => b.trainerId === id && b.userName
        );
        setReviews(trainerReviews);
      });
  }, [id]);

  // Booking handler
  const handleBooking = async e => {
    e.preventDefault();
    if (!trainer) return alert("Trainer not loaded");

    // Check for active booking
    if (activeBooking && !courseEnded) {
      alert("You already have an active booking. Cannot book another trainer.");
      return;
    }

    const bookingData = {
      trainerId: trainer.id,
      trainerName: trainer.title,
      userName: form.userName,
      userEmail: form.userEmail,
      date: form.date,
      time: form.time,
      duration: trainer.duration || "30"
    };

    try {
      const res = await fetch("http://localhost:8000/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData)
      });
      if (!res.ok) throw new Error("Booking failed");

      alert("Booking successful!");
      navigate(`/personal/${trainer.id}/start`);
    } catch (err) {
      console.error(err);
      alert("Booking failed. Try again.");
    }
  };

  if (!trainer) return <div className="text-center py-5">Loading...</div>;

  return (
    <div className="container my-5">
      <h2 className="text-success text-center">{trainer.title}</h2>
      <p className="text-center">{trainer.description}</p>

      {activeBooking && !courseEnded && (
        <div className="alert alert-info text-center">
          You have an active course until{" "}
          {new Date(new Date(activeBooking.date).setDate(new Date(activeBooking.date).getDate() + parseInt(activeBooking.duration))).toDateString()}
        </div>
      )}

      {courseEnded && (
        <div className="alert alert-success text-center">
          Your previous course has ended! You can book a new trainer.
        </div>
      )}

      <div className="row mt-4">
        <div className="col-md-6">
          <img
            src={trainer.image}
            alt={trainer.title}
            className="img-fluid rounded shadow-sm"
          />
        </div>
        <div className="col-md-6">
          <h5>Full Details:</h5>
          <p>{trainer.fullDetails}</p>

          <h5>Workout Plan:</h5>
          {trainer.workoutPlan.map((phase, idx) => (
            <div key={idx} className="mb-3">
              <strong>{phase.phase}</strong>
              <ul>
                {phase.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}

          <h5>Videos:</h5>
          {trainer.videos.map((vid, i) => (
            <div key={i} className="mb-3">
              <iframe
                width="100%"
                height="200"
                src={vid}
                title={`Video ${i}`}
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>
          ))}

          <h5 className="mt-4">Book This Trainer:</h5>
          <form onSubmit={handleBooking}>
            <label>Name</label>
            <input type="text" className="form-control mb-2" value={form.userName} readOnly />
            <label>Email</label>
            <input type="email" className="form-control mb-2" value={form.userEmail} readOnly />
            <label>Date</label>
            <input
              type="date"
              className="form-control mb-2"
              required
              onChange={e => setForm(prev => ({ ...prev, date: e.target.value }))}
            />
            <label>Time</label>
            <input
              type="time"
              className="form-control mb-2"
              required
              onChange={e => setForm(prev => ({ ...prev, time: e.target.value }))}
            />
            <button type="submit" className="btn btn-success w-100 mt-2" disabled={activeBooking && !courseEnded}>
              Confirm Booking
            </button>
          </form>
        </div>
      </div>
      <button
  className="btn btn-warning mt-3"
  onClick={() => navigate(`/chat/${trainer.id}`)}
>
  Chat with Trainer
</button>
      <div className="mt-5">
        <h4>Reviews:</h4>
        {reviews.length ? (
          reviews.map((rev, i) => (
            <div key={i} className="border p-2 mb-2 rounded">
              <strong>{rev.userName}:</strong> {rev.comments || "Great session!"}
            </div>
          ))
        ) : (
          <p>No reviews yet.</p>
        )}
      </div>
    </div>
  );
}

export default TrainerProfile;

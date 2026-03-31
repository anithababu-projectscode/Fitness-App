
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function UserDashboard() {
//   const [user, setUser] = useState(null);
//   const [booking, setBooking] = useState(null);
//   const [daysRemaining, setDaysRemaining] = useState(null);

//   const navigate = useNavigate();

//   /* ================= LOAD USER ================= */
//   useEffect(() => {
//     const loggedUser = JSON.parse(localStorage.getItem("user"));
//     if (!loggedUser) {
//       navigate("/login");
//       return;
//     }
//     setUser(loggedUser);
//   }, [navigate]);

//   /* ================= LOAD BOOKING ================= */
//   useEffect(() => {
//     if (!user) return;

//     fetch(`http://localhost:8000/bookings?userEmail=${user.email}`)
//       .then(res => res.json())
//       .then(data => {
//         if (data.length === 0) {
//           setBooking(null);
//           return;
//         }

//         // latest booking
//         const latest = data.sort(
//           (a, b) => new Date(b.date) - new Date(a.date)
//         )[0];

//         setBooking(latest);

//         // calculate days remaining (30 days course)
//         const startDate = new Date(latest.date);
//         const endDate = new Date(startDate);
//         endDate.setDate(endDate.getDate() + 30);

//         const today = new Date();
//         const diff = endDate - today;
//         setDaysRemaining(Math.ceil(diff / (1000 * 60 * 60 * 24)));
//       });
//   }, [user]);

//   if (!user) return <div className="text-center py-5">Loading...</div>;

//   return (
//     <div className="container my-5">
//       <h2 className="text-center text-success">
//         Welcome, {user.username}!
//       </h2>

//       <div className="card shadow p-4 mt-4 mx-auto" style={{ maxWidth: "500px" }}>
//         {booking ? (
//           <>
//             <h5 className="text-center">Trainer Details</h5>

//             <p>
//               <strong>Trainer:</strong> {booking.trainerName}
//             </p>

//             <p>
//               <strong>Start Date:</strong> {booking.date}
//             </p>

//             <p>
//               <strong>Duration:</strong> 30 Days
//             </p>

//             {daysRemaining > 0 ? (
//               <p className="text-info">
//                 <strong>{daysRemaining}</strong> days remaining
//               </p>
//             ) : (
//               <p className="text-success">
//                 Course completed! You can book a new trainer.
//               </p>
//             )}

//             <button
//               className="btn btn-primary w-100 mt-2"
//               onClick={() => navigate("/personal")}
//             >
//               View Trainers
//             </button>
//           </>
//         ) : (
//           <>
//             <h5 className="text-center text-danger">
//               No Active Booking
//             </h5>

//             <button
//               className="btn btn-success w-100 mt-3"
//               onClick={() => navigate("/personal")}
//             >
//               Book a Trainer
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function UserDashboard() {
//   const [user, setUser] = useState(null);
//   const [booking, setBooking] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [daysRemaining, setDaysRemaining] = useState(null);
//   const navigate = useNavigate();

//   /* Load user */
//   useEffect(() => {
//     const u = JSON.parse(localStorage.getItem("user"));
//     if (!u) {
//       navigate("/login");
//       return;
//     }
//     setUser(u);
//   }, [navigate]);

//   /* Load VALID booking only */
//   useEffect(() => {
//     if (!user) return;

//     fetch(`http://localhost:8000/bookings?userEmail=${user.email}`)
//       .then(res => res.json())
//       .then(bookings => {

//         // ✅ remove broken / invalid bookings
//         const validBookings = bookings.filter(
//           b =>
//             b.userEmail &&
//             /^\d{4}-\d{2}-\d{2}$/.test(b.date) // ONLY YYYY-MM-DD
//         );

//         if (validBookings.length === 0) {
//           setBooking(null);
//           return;
//         }

//         // latest booking by date
//         const latest = validBookings.sort(
//           (a, b) => new Date(b.date) - new Date(a.date)
//         )[0];

//         setBooking(latest);

//         const start = new Date(latest.date);
//         const end = new Date(start);
//         end.setDate(end.getDate() + 30);

//         setEndDate(end);

//         const today = new Date();
//         today.setHours(0, 0, 0, 0); // normalize

//         const diff =
//           Math.ceil((end - today) / (1000 * 60 * 60 * 24));

//         setDaysRemaining(diff);
//       });
//   }, [user]);

//   if (!user) return <div className="text-center">Loading...</div>;

//   return (
//     <div className="container my-5">
//       <h2 className="text-center text-success">
//         Welcome, {user.username}
//       </h2>

//       <div className="card p-4 shadow mx-auto" style={{ maxWidth: 500 }}>
//         {booking ? (
//           <>
//             <p><strong>Trainer:</strong> {booking.trainerName}</p>
//             <p><strong>Start Date:</strong> {booking.date}</p>
//             <p><strong>Course Ends On:</strong> {endDate.toDateString()}</p>

//             {daysRemaining > 0 ? (
//               <p className="text-info">
//                 {daysRemaining} days remaining
//               </p>
//             ) : (
//               <>
//                 <p className="text-success fw-bold">
//                   Course completed!
//                 </p>
//                 <button
//                   className="btn btn-success w-100"
//                   onClick={() => navigate("/personal")}
//                 >
//                   Book Next Trainer
//                 </button>
//               </>
//             )}
//           </>
//         ) : (
//           <>
//             <p className="text-danger text-center">
//               No active booking
//             </p>
//             <button
//               className="btn btn-success w-100"
//               onClick={() => navigate("/personal")}
//             >
//               Book Trainer
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function UserDashboard() {
  const [user, setUser] = useState(null);
  const [booking, setBooking] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [daysRemaining, setDaysRemaining] = useState(null);
// ///
const [trainer, setTrainer] = useState(null);

  const navigate = useNavigate();
  //chat
  const handleChat = () => {
    if (!trainer) {
      alert("Trainer not loaded yet");
      return;
    }
  
    navigate(`/chat/${trainer.id}`);
  };
  //////////////////////
  
  /* Load user */
  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user"));
    if (!u) {
      navigate("/login");
      return;
    }
    setUser(u);
  }, [navigate]);

  /* Load booking & calculate dates */
  useEffect(() => {
    if (!user) return;

    fetch(`http://localhost:8000/bookings?userEmail=${user.email}`)
      .then(res => res.json())
      .then(bookings => {
        const valid = bookings.filter(
          b => b.userEmail && /^\d{4}-\d{2}-\d{2}$/.test(b.date)
        );

        if (!valid.length) return;

        const latest = valid.sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        )[0];

        setBooking(latest);

        const start = new Date(latest.date);
        const end = new Date(start);
        end.setDate(end.getDate() + 30);
        setEndDate(end);

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const diff =
          Math.ceil((end - today) / (1000 * 60 * 60 * 24));

        setDaysRemaining(diff);

        // 🎉 SHOW NOTIFICATION WHEN COURSE COMPLETES
        if (diff === 0) {
          toast.success("🎉 Your training course is completed!");
        }

        if (diff < 0) {
          toast.warn("⚠️ Your course has ended. Please book next trainer.");
        }
      });
  }, [user]);

  if (!user) return <div>Loading...</div>;

  return (
    <div className="container my-5">
      <ToastContainer position="top-right" autoClose={4000} />

      <h2 className="text-center text-success">
        Welcome, {user.username}
      </h2>

      <div className="card p-4 shadow mx-auto mt-4" style={{ maxWidth: 500 }}>
        {booking ? (
          <>
            <p><strong>Trainer:</strong> {booking.trainerName}</p>
            <p><strong>Start Date:</strong> {booking.date}</p>
            <p><strong>Course Ends On:</strong> {endDate?.toDateString()}</p>

            {daysRemaining > 0 && (
              <p className="text-info">
                ⏳ {daysRemaining} days remaining
              </p>
            )}
   {/* chat */}
   
   <button
  className="btn btn-warning mt-3"
  onClick={handleChat}

>
  Chat with Trainer
</button>

   {/*  */}
            {daysRemaining === 0 && (
              <p className="text-success fw-bold">
                🎉 Course completed today!
              </p>
            )}

            {daysRemaining < 0 && (
              <>
                <p className="text-danger fw-bold">
                  ⚠️ Course ended
                </p>
                <button
                  className="btn btn-success w-100"
                  onClick={() => navigate("/personal")}
                >
                  Book Next Trainer
                </button>
              </>
            )}
          </>
        ) : (
          <button
            className="btn btn-success w-100"
            onClick={() => navigate("/personal")}
          >
            Book Trainer
          </button>
        )}
      </div>
    </div>
  );
}

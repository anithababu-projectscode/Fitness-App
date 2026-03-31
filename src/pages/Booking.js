import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [trainer, setTrainer] = useState(null);
  const [user, setUser] = useState(null);
  const [hasActiveBooking, setHasActiveBooking] = useState(false);

  const [form, setForm] = useState({
    userName: "",
    userEmail: "",
    date: "",
    time: ""
  });

  // Reset state when page loads
  useEffect(() => {
    setHasActiveBooking(false);
  }, []);

  // Load logged-in user
  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("user"));
    if (!u) {
      navigate("/login");
      return;
    }
    setUser(u);
    setForm(prev => ({
      ...prev,
      userName: u.username,
      userEmail: u.email
    }));
  }, [navigate]);

  // Fetch trainer
  useEffect(() => {
    fetch("http://localhost:8000/personal")
      .then(res => res.json())
      .then(data => {
        const found = data.find(t => String(t.id) === String(id));
        if (!found) navigate("/personal");
        else setTrainer(found);
      });
  }, [id, navigate]);

  // ✅ Check booking for THIS USER ONLY
  useEffect(() => {
    if (!user?.email) {
      setHasActiveBooking(false);
      return;
    }
  
    fetch("http://localhost:8000/bookings")
      .then(res => res.json())
      .then(allBookings => {
        const userBookings = allBookings.filter(
          b => b.userEmail && b.userEmail === user.email
        );
  
        setHasActiveBooking(userBookings.length > 0);
      });
  }, [user]);
  

  // Submit booking
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (hasActiveBooking) {
      alert("You already have an active booking.");
      return;
    }

    const bookingData = {
      trainerId: trainer.id,
      trainerName: trainer.title,
      userName: form.userName,
      userEmail: form.userEmail,
      date: form.date,
      time: form.time
    };

    await fetch("http://localhost:8000/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookingData)
    });

    alert("Booking successful!");
    navigate(`/personal/${trainer.id}/start`);
  };

  if (!trainer) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="container mt-5">
      <h2 className="text-success text-center">Book Trainer Session</h2>

      <div className="card shadow p-4 mt-4">
        <h4>Trainer: {trainer.title}</h4>

        {hasActiveBooking && (
          <div className="alert alert-warning mt-3">
            You already have an active booking.
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-3">
          <label>Your Name</label>
          <input className="form-control mb-3" value={form.userName} readOnly />

          <label>Your Email</label>
          <input className="form-control mb-3" value={form.userEmail} readOnly />

          <label>Select Date</label>
          <input
            type="date"
            className="form-control mb-3"
            required
            disabled={hasActiveBooking}
            onChange={e => setForm({ ...form, date: e.target.value })}
          />

          <label>Select Time</label>
          <input
            type="time"
            className="form-control mb-3"
            required
            disabled={hasActiveBooking}
            onChange={e => setForm({ ...form, time: e.target.value })}
          />

          <button
            className="btn btn-success w-100"
            disabled={hasActiveBooking}
          >
            {hasActiveBooking ? "Already Booked" : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Booking;


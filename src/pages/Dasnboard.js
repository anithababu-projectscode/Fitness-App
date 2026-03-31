import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Dashboard.css";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Load logged-in user
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/login");
      return;
    }
    setUser(JSON.parse(storedUser));
  }, [navigate]);

  // ✅ Proper logout
  const handleLogout = () => {
    localStorage.clear();        // 🔥 remove ALL old user data
    navigate("/login");
    window.location.reload();   // 🔥 reset React state
  };

  if (!user) {
    return <div className="text-center py-5">Loading...</div>;
  }

  return (
    <div className="container my-5">
      <h2 className="text-center text-success mb-4">
        Welcome, {user.username || user.email}!
      </h2>

      <div className="card mx-auto shadow-sm" style={{ maxWidth: "500px" }}>
        <div className="card-body text-center">
          <p><strong>Username:</strong> {user.username || "N/A"}</p>
          <p><strong>Email:</strong> {user.email}</p>

          <button className="btn btn-danger mt-3" onClick={handleLogout}>
            Logout
          </button>

          <button
            className="btn btn-success mt-3 ms-3"
            onClick={() => navigate("/edit-profile")}
          >
            Edit Profile
          </button>

          <button
            className="btn btn-warning mt-3 ms-3"
            onClick={() => navigate("/UserDashboard")}
          >
            View Status
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

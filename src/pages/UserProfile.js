import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const UserProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Load logged-in user from LocalStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);

    // If no user found → redirect to login
    if (!storedUser) {
      navigate("/login");
    }
  }, [navigate]);

  // Logout user
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) return <h4 className="text-center mt-5">Loading Profile...</h4>;

  return (
    <div className="container my-5">
      <div className="card mx-auto shadow" style={{ maxWidth: "500px" }}>
        
        <div className="card-body text-center">
          <img
            src={user.profileImage || "/assets/user-default.png"}
            alt="User Profile"
            style={{ width: "120px", height: "120px", objectFit: "cover", borderRadius: "50%" }}
            className="mb-3"
          />

          <h3>{user.name}</h3>
          <p className="text-muted">{user.email}</p>

          {user.mobile && (
            <p>
              <strong>Mobile:</strong> {user.mobile}
            </p>
          )}

          <button className="btn btn-warning w-100 my-2" onClick={() => navigate("/edit-profile")}>
            Edit Profile
          </button>

          <button className="btn btn-danger w-100" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;

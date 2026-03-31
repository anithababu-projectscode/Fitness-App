import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const EditProfile = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    id: null,
  });
  const [status, setStatus] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
      return;
    }

    setForm(storedUser); // preload form
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSave = async () => {
    if (!form.id) {
      alert("User ID missing. Cannot update.");
      return;
    }

    setStatus("Saving...");

    try {
      const response = await fetch(`http://localhost:8000/Register/${form.id}`, {
        method: "PUT", // or PATCH
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Failed to update user");
      }

      const updatedUser = await response.json();

      // Update in localStorage
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setStatus("Profile updated!");
      setTimeout(() => navigate("/dashboard"), 1000);

    } catch (error) {
      console.error("Update error:", error);
      setStatus("Failed to update profile.");
    }
  };

  return (
    <div className="container my-5" style={{ maxWidth: "500px" }}>
      <h3 className="text-center text-success mb-4">Edit Profile</h3>

      <div className="card shadow-sm">
        <div className="card-body">

          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              className="form-control"
              value={form.username}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <button className="btn btn-success w-100" onClick={handleSave}>
            Save Changes
          </button>

          {status && (
            <p className="text-center mt-3 text-primary">{status}</p>
          )}

        </div>
      </div>
    </div>
  );
};

export default EditProfile;

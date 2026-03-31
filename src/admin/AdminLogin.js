// src/admin/AdminLogin.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123"; // change as needed

const AdminLogin = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.username === ADMIN_USERNAME && form.password === ADMIN_PASSWORD) {
      // simple token
      localStorage.setItem("adminToken", "logged-in");
      setStatus("Login successful");
      navigate("/admin");
    } else {
      setStatus("Invalid credentials");
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: 480 }}>
      <h3 className="text-center mb-3">Admin Login</h3>
      <div className="card p-3 shadow-sm">
        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <input name="username" value={form.username} onChange={handleChange} required placeholder="Username" className="form-control" />
          </div>
          <div className="mb-3">
            <input name="password" type="password" value={form.password} onChange={handleChange} required placeholder="Password" className="form-control" />
          </div>

          <button style={{backgroundColor:"green"}} className="btn btn-primary w-100">Login</button>
        </form>
        {status && <p className="mt-3 text-center">{status}</p>}
        <div className="text-muted small mt-2">Default admin: <strong>admin / admin123</strong></div>
      </div>
    </div>
  );
};

export default AdminLogin;

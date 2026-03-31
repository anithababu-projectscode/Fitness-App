import React, { useState } from "react";
import { useNavigate } from "react-router-dom";  // Import useNavigate
import "bootstrap/dist/css/bootstrap.min.css";
import "./Register.css";

const Register = () => {
  const [user, setUser] = useState({ username: "", email: "", password: "" });
  const [status, setStatus] = useState("");
  const navigate = useNavigate();  // Initialize useNavigate

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevUser) => ({ ...prevUser, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Registering...");
    try {
      const res = await fetch("http://localhost:8000/Register");
      const users = await res.json();
      const userExists = users.some((u) => u.email === user.email);
      if (userExists) {
        setStatus("Email already registered.");
      } else {
        await fetch("http://localhost:8000/Register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(user),
        });
        setStatus("Registration successful!");
        setUser({ username: "", email: "", password: "" });
        
        // Redirect to login after successful registration
        setTimeout(() => navigate("/login"), 1500);  // Wait 1.5 seconds before redirecting
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("Registration failed.");
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center text-success mb-4">Register</h2>
      <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: "500px" }}>
        <div className="mb-3">
          <input
            type="text"
            name="username"
            value={user.username}
            onChange={handleChange}
            className="form-control"
            placeholder="Username"
            required
          />
        </div>
        <div className="mb-3">
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            className="form-control"
            placeholder="Email"
            required
          />
        </div>
        <div className="mb-3">
          <input
            type="password"
            name="password"
            value={user.password}
            onChange={handleChange}
            className="form-control"
            placeholder="Password"
            required
          />
        </div>
        <button type="submit" className="btn btn-success w-100">Register</button>
      </form>
      {status && <div className="text-center text-success mt-3">{status}</div>}
    </div>
  );
};

export default Register;




//FOR CREATEING PROJECT 
//ERROR CREATE-REACT-APP-5.0.0 VERSION THIS IS THE SOLUTION FOR THAT|
// npm uninstall -g create-react-app
// npx create-react-app blog

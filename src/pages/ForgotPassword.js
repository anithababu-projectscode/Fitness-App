import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [user, setUser] = useState(null);
  const [newPass, setNewPass] = useState("");
  const navigate = useNavigate();

  const handleFindUser = async (e) => {
    e.preventDefault();
    setStatus("Checking email...");

    try {
      const res = await fetch("http://localhost:8000/Register");
      const users = await res.json();
      const found = users.find((u) => u.email === email);

      if (found) {
        setUser(found);
        setStatus("Email found! Enter new password.");
      } else {
        setStatus("No user found with this email.");
      }
    } catch (error) {
      console.error(error);
      setStatus("Error checking email.");
    }
  };

  const handleResetPassword = async () => {
    if (!newPass) {
      setStatus("Password cannot be empty.");
      return;
    }

    try {
      const res = await fetch(`http://localhost:8000/Register/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: newPass }),
      });

      if (!res.ok) throw new Error("Failed to update password");

      setStatus("Password updated successfully!");
      setTimeout(() => navigate("/login"), 1500);

    } catch (error) {
      console.error(error);
      setStatus("Failed to update password.");
    }
  };

  return (
    <div className="container my-5" style={{ maxWidth: "500px" }}>
      <h3 className="text-center text-success mb-3">Forgot Password</h3>

      {!user && (
        <form onSubmit={handleFindUser}>
          <div className="mb-3">
            <label className="form-label">Enter your email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-success w-100">Find Account</button>
        </form>
      )}

      {user && (
        <div className="mt-4">
          <label className="form-label">Enter New Password</label>
          <input
            type="password"
            className="form-control mb-3"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
          />

          <button className="btn btn-success w-100" onClick={handleResetPassword}>
            Reset Password
          </button>
        </div>
      )}

      {status && (
        <p className="text-center mt-3 text-primary">{status}</p>
      )}
    </div>
  );
};

export default ForgotPassword;

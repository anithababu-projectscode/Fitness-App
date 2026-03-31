// import React, { useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./Login.css";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const navigate = useNavigate();
//   const [credentials, setCredentials] = useState({ email: "", password: "" });
//   const [status, setStatus] = useState("");

//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCredentials((prevCreds) => ({ ...prevCreds, [name]: value }));
//   };

//   // Handle form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setStatus("Logging in...");
//     try {
//       const res = await fetch("http://localhost:8000/Register"); // Updated endpoint
//       const users = await res.json();
//       const user = users.find(
//         (u) => u.email === credentials.email && u.password === credentials.password
//       );
//       if (user) {
//         localStorage.setItem("user", JSON.stringify(user)); // Save user to local storage
//         setStatus("Login successful!");
//         setCredentials({ email: "", password: "" });
//         setTimeout(() => {
//           navigate("/dashboard"); // Redirect to Dashboard
//         }, 1000);
//       } else {
//         setStatus("Invalid email or password.");
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       setStatus("Login failed.");
//     }
//   };

//   return (
//     <div className="container my-5">
//       <h2 className="text-center text-success mb-4">Login</h2>
//       <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: "500px" }}>
//         <div className="mb-3">
//           <input
//             type="email"
//             name="email"
//             value={credentials.email}
//             onChange={handleChange}
//             className="form-control"
//             placeholder="Email"
//             required
//           />
//         </div>
//         <div className="mb-3">
//           <input
//             type="password"
//             name="password"
//             value={credentials.password}
//             onChange={handleChange}
//             className="form-control"
//             placeholder="Password"
//             required
//           />
//         </div>
//         <button type="submit" className="btn btn-success w-100">Login</button>
//       </form>
//       {status && (
//         <div className={`text-center mt-3 ${status.includes("failed") || status.includes("Invalid") ? "text-danger" : "text-success"}`}>
//           {status}
//         </div>
//       )}
//       {/* forgot password */}
//       <div className="text-center mt-2">
//   <button
//     type="button"
//     className="btn btn-link"
//     onClick={() => navigate("/forgot-password")}
//   >
//     Forgot Password?
//   </button>
// </div>

//     </div>
//   );
// };

// export default Login;
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prevCreds) => ({ ...prevCreds, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Logging in...");

    try {
      const res = await fetch("http://localhost:8000/Register");
      const users = await res.json();

      const user = users.find(
        (u) => u.email === credentials.email && u.password === credentials.password
      );

      // if (user) {
      //   localStorage.setItem("user", JSON.stringify(user));
      //   setStatus("Login successful!");
      //   setCredentials({ email: "", password: "" });

      //   setTimeout(() => {
      //     navigate("/dashboard");
      //   }, 1000);
      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
        setStatus("Login successful!");
        setCredentials({ email: "", password: "" });
      
        setTimeout(() => {
          navigate("/personal");   // Redirect here
        }, 1000);
      
      
      } else {
        setStatus("Invalid email or password.");
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("Login failed.");
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center text-success mb-4">Login</h2>

      <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: "500px" }}>
        <div className="mb-3">
          <input
            type="email"
            name="email"
            value={credentials.email}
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
            value={credentials.password}
            onChange={handleChange}
            className="form-control"
            placeholder="Password"
            required
          />
        </div>

        <button type="submit" className="btn btn-success w-100">Login</button>
      </form>

      {status && (
        <div className={`text-center mt-3 ${status.includes("failed") || status.includes("Invalid") ? "text-danger" : "text-success"}`}>
          {status}
        </div>
      )}

      {/* Forgot password */}
      <div className="text-center mt-3">
        <button
          type="button"
          className="btn btn-link"
          onClick={() => navigate("/forgot-password")}
        >
          Forgot Password?
        </button>
      </div>

      {/* New user register */}
      <div className="text-center mt-2">
        <span>New user?</span>{" "}
        <button
          type="button"
          className="btn btn-link"
          onClick={() => navigate("/register")}
        >
          Create an account
        </button>
      </div>

    </div>
  );
};

export default Login;

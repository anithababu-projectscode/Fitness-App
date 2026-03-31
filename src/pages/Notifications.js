// src/components/Notifications.jsx
import React from "react";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const Notifications = () => {
  const notifySuccess = () => toast.success("Workout saved successfully!");
  const notifyError = () => toast.error("Something went wrong!");

  return (
    <div>
      <button className="btn btn-success me-2" onClick={notifySuccess}>Success Notification</button>
      <button className="btn btn-danger" onClick={notifyError}>Error Notification</button>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
    </div>
  );
};

export default Notifications;

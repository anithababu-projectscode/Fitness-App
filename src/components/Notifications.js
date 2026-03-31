// src/components/Notifications.jsx
import React from "react";
import { toast, ToastContainer } from "react-toastify";

export default function Notifications() {
  return (
    <>
      <button className="btn btn-success me-2" onClick={() => toast.success("Saved!")}>Test Success</button>
      <ToastContainer position="top-right" />
    </>
  );
}

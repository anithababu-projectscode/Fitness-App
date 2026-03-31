import { Routes, Route, Navigate } from "react-router-dom";
import AdminNavbar from "./AdminNavbar";
import Users from "./Users";
import Trainers from "./Trainers";
import Services from "./Services";
import Dashboard from "./Dashboard";
import Usercontact from "./usercontact";

const AdminApp = () => {
  const isAdmin = localStorage.getItem("adminToken");

  if (!isAdmin) {
    return <Navigate to="/admin/login" />;
  }

  return (
    <>
      <AdminNavbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="trainers" element={<Trainers />} />
        <Route path="services" element={<Services />} />
        <Route path="usercontact" element={<Usercontact />} />

      </Routes>
    </>
  );
};

export default AdminApp;

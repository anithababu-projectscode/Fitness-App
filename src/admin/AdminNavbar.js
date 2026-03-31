import { useNavigate, NavLink } from "react-router-dom";

const AdminNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/"); // go to home page
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">Admin Panel</span>

      <div>
        <NavLink to="/admin" className="btn btn-light btn-sm mx-1">Dashboard</NavLink>
        <NavLink to="/admin/users" className="btn btn-light btn-sm mx-1">Users</NavLink>
        <NavLink to="/admin/trainers" className="btn btn-light btn-sm mx-1">Trainers</NavLink>
        <NavLink to="/admin/services" className="btn btn-light btn-sm mx-1">Services</NavLink>
        <NavLink to="/admin/usercontact" className="btn btn-light btn-sm mx-1">Contact</NavLink>
       

        <button className="btn btn-danger btn-sm mx-2" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default AdminNavbar;

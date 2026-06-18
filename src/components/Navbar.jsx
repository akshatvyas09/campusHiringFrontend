import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        CampusHire
      </Link>

      <div className="navbar-links">
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn-link-primary">
              Register
            </Link>
          </>
        )}

        {user && user.role === "student" && (
          <>
            <Link to="/student/jobs">Browse Jobs</Link>
            <Link to="/student/applications">My Applications</Link>
            <Link to="/student/profile">My Profile</Link>
          </>
        )}

        {user && user.role === "company" && (
          <>
            <Link to="/company/jobs">My Jobs</Link>
            <Link to="/company/post-job">Post a Job</Link>
            <Link to="/company/profile">Company Profile</Link>
          </>
        )}

        {user && user.role === "admin" && (
          <>
            <Link to="/admin">Dashboard</Link>
            <Link to="/admin/companies">Companies</Link>
            <Link to="/admin/jobs">Jobs</Link>
            <Link to="/admin/students">Students</Link>
          </>
        )}

        {user && (
          <span className="navbar-user">
            <span className="navbar-user-name">{user.name}</span>
            <button className="btn-link" onClick={handleLogout}>
              Logout
            </button>
          </span>
        )}
      </div>
    </nav>
  );
}

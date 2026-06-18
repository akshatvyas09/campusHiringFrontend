import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="page-container">
      <div className="hero">
        <h1>CampusHire</h1>
        <p>
          A centralized platform connecting Students, Placement Admins and Companies —
          automated eligibility filtering, real-time application tracking, and secure,
          admin-verified job postings, all in one place.
        </p>
        {!user && (
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <Link to="/register" className="btn btn-primary">
              Get Started
            </Link>
            <Link to="/login" className="btn btn-outline">
              Login
            </Link>
          </div>
        )}
      </div>

      <div className="role-cards">
        <div className="role-card">
          <h3>🎓 Students</h3>
          <p>
            Build a complete profile with your CGPA, skills and resume, then browse
            admin-approved jobs. See instantly whether you're eligible, and if not, exactly
            which skills you're missing.
          </p>
        </div>
        <div className="role-card">
          <h3>🏢 Companies</h3>
          <p>
            Register, get verified by the placement office, then post jobs with your own
            CGPA and skill requirements. Review applicants, auto-shortlist eligible
            candidates, and move them through your hiring pipeline.
          </p>
        </div>
        <div className="role-card">
          <h3>🛡️ Admin</h3>
          <p>
            Verify companies and approve job postings before they go live — a security
            checkpoint for the whole platform. Track every registered student, every
            application, and view placement analytics at a glance.
          </p>
        </div>
      </div>
    </div>
  );
}

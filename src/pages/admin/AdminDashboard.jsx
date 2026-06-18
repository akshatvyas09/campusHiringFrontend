import React, { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/admin/analytics")
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loader">Loading analytics...</div>;
  if (!data) return <div className="empty-state">Could not load analytics.</div>;

  return (
    <div className="page-container">
      <h2 className="section-title">Admin Dashboard</h2>
      <p className="section-subtitle">Overall placement activity across the platform.</p>

      <h3 className="card-title">Students</h3>
      <div className="grid grid-3" style={{ marginBottom: "1.5rem" }}>
        <div className="stat-card">
          <div className="stat-number">{data.students.total}</div>
          <div className="stat-label">Registered Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{data.students.profileComplete}</div>
          <div className="stat-label">Profiles Complete</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{data.students.profileIncomplete}</div>
          <div className="stat-label">Profiles Incomplete</div>
        </div>
      </div>

      <h3 className="card-title">Companies</h3>
      <div className="grid grid-3" style={{ marginBottom: "1.5rem" }}>
        <div className="stat-card">
          <div className="stat-number">{data.companies.total}</div>
          <div className="stat-label">Total Registered</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{data.companies.approved}</div>
          <div className="stat-label">Verified</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{data.companies.pending}</div>
          <div className="stat-label">Pending Verification</div>
        </div>
      </div>

      <h3 className="card-title">Jobs</h3>
      <div className="grid grid-3" style={{ marginBottom: "1.5rem" }}>
        <div className="stat-card">
          <div className="stat-number">{data.jobs.total}</div>
          <div className="stat-label">Total Postings</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{data.jobs.approved}</div>
          <div className="stat-label">Live (Approved)</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{data.jobs.pending}</div>
          <div className="stat-label">Awaiting Approval</div>
        </div>
      </div>

      <h3 className="card-title">Applications Pipeline</h3>
      <div className="grid grid-4">
        <div className="stat-card">
          <div className="stat-number">{data.applications.byStatus.Applied}</div>
          <div className="stat-label">Applied</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{data.applications.byStatus.Shortlisted}</div>
          <div className="stat-label">Shortlisted</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{data.applications.byStatus.Interview}</div>
          <div className="stat-label">Interview</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{data.applications.byStatus.Selected}</div>
          <div className="stat-label">Selected</div>
        </div>
      </div>
    </div>
  );
}

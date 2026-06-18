import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import StatusBadge from "../../components/StatusBadge";

const TABS = [
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
];

export default function PendingJobs() {
  const [tab, setTab] = useState("pending");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [reasonDraft, setReasonDraft] = useState({});

  const load = async (status) => {
    setLoading(true);
    const res = await api.get("/admin/jobs", { params: { status } });
    setJobs(res.data.jobs);
    setLoading(false);
  };

  useEffect(() => {
    load(tab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const handleApprove = async (id) => {
    setBusyId(id);
    setMessage("");
    try {
      await api.put(`/admin/jobs/${id}/approve`);
      setMessage("Job approved and is now live for students");
      load(tab);
    } finally {
      setBusyId(null);
    }
  };

  const handleReject = async (id) => {
    setBusyId(id);
    setMessage("");
    try {
      await api.put(`/admin/jobs/${id}/reject`, { reason: reasonDraft[id] || "" });
      setMessage("Job rejected");
      load(tab);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="page-container">
      <h2 className="section-title">Job Approval</h2>
      <p className="section-subtitle">
        Every job posted by a company is held here until you approve it — a security gate
        before it becomes visible to students.
      </p>

      <div className="tabs">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={tab === t.key ? "active" : ""}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {message && <div className="alert alert-success">{message}</div>}

      {loading ? (
        <div className="page-loader">Loading...</div>
      ) : jobs.length === 0 ? (
        <div className="empty-state">No jobs in this category.</div>
      ) : (
        jobs.map((job) => (
          <div className="job-card" key={job._id}>
            <div className="job-card-top">
              <div>
                <h3 className="job-title">{job.title}</h3>
                <p className="job-company">{job.company?.companyName}</p>
              </div>
              <StatusBadge status={job.status} />
            </div>

            <p>{job.description}</p>

            <div className="job-meta">
              <span>📍 {job.location || "Not specified"}</span>
              {job.ctc && <span>💰 {job.ctc}</span>}
              <span>🎯 Min CGPA: {job.minCGPA}</span>
            </div>

            <div style={{ margin: "0.4rem 0" }}>
              {job.requiredSkills.map((s) => (
                <span key={s} className="skill-chip">
                  {s}
                </span>
              ))}
            </div>

            {job.status === "rejected" && job.rejectionReason && (
              <div className="alert alert-error">Reason: {job.rejectionReason}</div>
            )}

            {job.status === "approved" && (
              <Link to={`/admin/jobs/${job._id}/applicants`} className="btn btn-outline btn-sm">
                View Applicants
              </Link>
            )}

            {job.status === "pending" && (
              <>
                <input
                  placeholder="Rejection reason (optional)"
                  value={reasonDraft[job._id] || ""}
                  onChange={(e) =>
                    setReasonDraft({ ...reasonDraft, [job._id]: e.target.value })
                  }
                  style={{
                    width: "100%",
                    marginBottom: "0.6rem",
                    padding: "0.5rem",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                  }}
                />
                <div className="btn-row">
                  <button
                    className="btn btn-success btn-sm"
                    disabled={busyId === job._id}
                    onClick={() => handleApprove(job._id)}
                  >
                    Approve
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    disabled={busyId === job._id}
                    onClick={() => handleReject(job._id)}
                  >
                    Reject
                  </button>
                </div>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}

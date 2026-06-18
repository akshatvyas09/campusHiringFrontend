import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api, { resolveFileUrl } from "../../api/axios";
import StatusBadge from "../../components/StatusBadge";

const NEXT_STATUS = {
  Applied: "Shortlisted",
  Shortlisted: "Interview",
  Interview: "Selected",
};

export default function ViewApplicants() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/companies/jobs/${jobId}/applicants`);
      setJob(res.data.job);
      setApplicants(res.data.applicants);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load applicants");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jobId]);

  const updateStatus = async (applicationId, status) => {
    setBusyId(applicationId);
    setMessage("");
    setError("");
    try {
      await api.put(`/companies/applications/${applicationId}/status`, { status });
      setMessage(`Marked as ${status}`);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update status");
    } finally {
      setBusyId(null);
    }
  };

  const autoShortlist = async () => {
    setMessage("");
    setError("");
    try {
      const res = await api.post(`/companies/jobs/${jobId}/auto-shortlist`);
      setMessage(res.data.message);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Auto-shortlist failed");
    }
  };

  if (loading) return <div className="page-loader">Loading applicants...</div>;

  return (
    <div className="page-container">
      <Link to="/company/jobs" className="form-hint">← Back to my jobs</Link>
      <h2 className="section-title" style={{ marginTop: "0.5rem" }}>
        Applicants for {job?.title}
      </h2>
      <p className="section-subtitle">
        Min CGPA: {job?.minCGPA} · Required skills: {job?.requiredSkills.join(", ") || "None"}
      </p>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <button className="btn btn-accent btn-sm" onClick={autoShortlist} style={{ marginBottom: "1.2rem" }}>
        Auto-Shortlist Eligible Applicants
      </button>

      {applicants.length === 0 && (
        <div className="empty-state">No students have applied to this job yet.</div>
      )}

      <div className="table-wrap">
        {applicants.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>CGPA</th>
                <th>Skills</th>
                <th>Resume</th>
                <th>Eligibility</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {applicants.map((app) => (
                <tr key={app._id}>
                  <td>
                    {app.student?.name}
                    <br />
                    <span className="form-hint">{app.student?.email}</span>
                  </td>
                  <td>{app.student?.cgpa ?? "-"}</td>
                  <td>{(app.student?.skills || []).join(", ")}</td>
                  <td>
                    {app.student?.resumeUrl ? (
                      <a href={resolveFileUrl(app.student.resumeUrl)} target="_blank" rel="noreferrer">
                        View
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td>
                    {app.eligibility.eligible ? (
                      <span className="badge badge-green">Eligible</span>
                    ) : (
                      <span className="badge badge-red">Not Eligible</span>
                    )}
                  </td>
                  <td>
                    <StatusBadge status={app.status} />
                  </td>
                  <td>
                    <div className="btn-row">
                      {NEXT_STATUS[app.status] && (
                        <button
                          className="btn btn-primary btn-sm"
                          disabled={busyId === app._id}
                          onClick={() => updateStatus(app._id, NEXT_STATUS[app.status])}
                        >
                          Move to {NEXT_STATUS[app.status]}
                        </button>
                      )}
                      {app.status !== "Rejected" && app.status !== "Selected" && (
                        <button
                          className="btn btn-danger btn-sm"
                          disabled={busyId === app._id}
                          onClick={() => updateStatus(app._id, "Rejected")}
                        >
                          Reject
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

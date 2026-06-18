import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../api/axios";
import StatusBadge from "../../components/StatusBadge";

export default function AdminViewApplicants() {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [busyId, setBusyId] = useState(null);

  const load = async () => {
    setLoading(true);
    const res = await api.get(`/admin/jobs/${jobId}/applicants`);
    setJob(res.data.job);
    setApplicants(res.data.applicants);
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jobId]);

  const updateStatus = async (applicationId, status) => {
    setBusyId(applicationId);
    setMessage("");
    try {
      await api.put(`/admin/applications/${applicationId}/status`, { status });
      setMessage(`Marked as ${status}`);
      load();
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <div className="page-loader">Loading applicants...</div>;

  return (
    <div className="page-container">
      <Link to="/admin/jobs" className="form-hint">← Back to jobs</Link>
      <h2 className="section-title" style={{ marginTop: "0.5rem" }}>
        Applicants for {job?.title} <span className="form-hint">({job?.company?.companyName})</span>
      </h2>

      {message && <div className="alert alert-success">{message}</div>}

      {applicants.length === 0 ? (
        <div className="empty-state">No applicants for this job yet.</div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>CGPA</th>
                <th>Eligibility</th>
                <th>Status</th>
                <th>Override</th>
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
                    <select
                      value={app.status}
                      disabled={busyId === app._id}
                      onChange={(e) => updateStatus(app._id, e.target.value)}
                    >
                      {["Applied", "Shortlisted", "Interview", "Selected", "Rejected"].map(
                        (s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        )
                      )}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

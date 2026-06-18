import React, { useEffect, useState } from "react";
import api from "../../api/axios";

export default function BrowseJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [applyingId, setApplyingId] = useState(null);

  const loadJobs = async () => {
    setLoading(true);
    try {
      const res = await api.get("/students/jobs");
      setJobs(res.data.jobs);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleApply = async (jobId) => {
    setMessage("");
    setError("");
    setApplyingId(jobId);
    try {
      const res = await api.post(`/students/apply/${jobId}`);
      setMessage(res.data.message);
      loadJobs();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to apply");
    } finally {
      setApplyingId(null);
    }
  };

  if (loading) return <div className="page-loader">Loading jobs...</div>;

  return (
    <div className="page-container">
      <h2 className="section-title">Browse Jobs</h2>
      <p className="section-subtitle">
        Only admin-approved job postings are shown here. Eligibility is calculated
        automatically from your profile.
      </p>

      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      {jobs.length === 0 && (
        <div className="empty-state">No approved jobs are available right now. Check back soon.</div>
      )}

      {jobs.map((job) => (
        <div className="job-card" key={job._id}>
          <div className="job-card-top">
            <div>
              <h3 className="job-title">{job.title}</h3>
              <p className="job-company">{job.company?.companyName}</p>
            </div>
            {job.eligibility.eligible ? (
              <span className="badge badge-green">Eligible</span>
            ) : (
              <span className="badge badge-red">Not Eligible</span>
            )}
          </div>

          <p>{job.description}</p>

          <div className="job-meta">
            <span>📍 {job.location || "Not specified"}</span>
            {job.ctc && <span>💰 {job.ctc}</span>}
            <span>🎯 Min CGPA: {job.minCGPA}</span>
            <span>👥 Openings: {job.openings}</span>
          </div>

          <div style={{ margin: "0.6rem 0" }}>
            {job.requiredSkills.map((skill) => {
              const isMissing = job.eligibility.missingSkills.includes(skill);
              return (
                <span key={skill} className={`skill-chip ${isMissing ? "missing" : ""}`}>
                  {skill}
                </span>
              );
            })}
          </div>

          {!job.eligibility.eligible && (
            <div className="alert alert-info" style={{ marginBottom: "0.8rem" }}>
              {job.eligibility.reasons.join(" · ")}
            </div>
          )}

          {job.alreadyApplied ? (
            <span className="badge badge-blue">Already Applied</span>
          ) : (
            <button
              className="btn btn-primary btn-sm"
              disabled={!job.eligibility.eligible || applyingId === job._id}
              onClick={() => handleApply(job._id)}
            >
              {applyingId === job._id ? "Applying..." : "Apply Now"}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

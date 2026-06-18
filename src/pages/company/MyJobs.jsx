import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import StatusBadge from "../../components/StatusBadge";

export default function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/companies/jobs")
      .then((res) => setJobs(res.data.jobs))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loader">Loading your jobs...</div>;

  return (
    <div className="page-container">
      <h2 className="section-title">My Job Postings</h2>
      <p className="section-subtitle">
        Track the approval status of every job you've posted and review applicants.
      </p>

      {jobs.length === 0 && (
        <div className="empty-state">
          You haven't posted any jobs yet. <Link to="/company/post-job">Post your first job</Link>
        </div>
      )}

      {jobs.map((job) => (
        <div className="job-card" key={job._id}>
          <div className="job-card-top">
            <div>
              <h3 className="job-title">{job.title}</h3>
              <p className="job-company">
                {job.location || "Not specified"} {job.ctc && `· ${job.ctc}`}
              </p>
            </div>
            <StatusBadge status={job.status} />
          </div>

          <p>{job.description}</p>

          <div className="job-meta">
            <span>🎯 Min CGPA: {job.minCGPA}</span>
            <span>👥 Openings: {job.openings}</span>
          </div>

          {job.status === "rejected" && job.rejectionReason && (
            <div className="alert alert-error">Reason: {job.rejectionReason}</div>
          )}

          {job.status === "approved" && (
            <Link to={`/company/jobs/${job._id}/applicants`} className="btn btn-primary btn-sm">
              View Applicants
            </Link>
          )}
          {job.status === "pending" && (
            <span className="form-hint">Waiting for admin approval before it goes live.</span>
          )}
        </div>
      ))}
    </div>
  );
}

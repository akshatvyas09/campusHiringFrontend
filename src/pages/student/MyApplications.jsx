import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import StatusBadge from "../../components/StatusBadge";

const STAGES = ["Applied", "Shortlisted", "Interview", "Selected"];

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/students/applications")
      .then((res) => setApplications(res.data.applications))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loader">Loading applications...</div>;

  return (
    <div className="page-container">
      <h2 className="section-title">My Applications</h2>
      <p className="section-subtitle">Track your application status in real time.</p>

      {applications.length === 0 && (
        <div className="empty-state">You haven't applied to any jobs yet.</div>
      )}

      {applications.map((app) => {
        const stageIndex = STAGES.indexOf(app.status);
        const isRejected = app.status === "Rejected";

        return (
          <div className="card" key={app._id}>
            <div className="job-card-top">
              <div>
                <h3 className="card-title">{app.job?.title}</h3>
                <p className="card-subtitle">{app.job?.company?.companyName}</p>
              </div>
              <StatusBadge status={app.status} />
            </div>

            {!isRejected && (
              <div className="btn-row" style={{ marginTop: "0.8rem" }}>
                {STAGES.map((stage, i) => (
                  <span
                    key={stage}
                    className={`badge ${i <= stageIndex ? "badge-green" : "badge-gray"}`}
                  >
                    {stage}
                  </span>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

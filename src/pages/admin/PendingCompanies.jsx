import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import StatusBadge from "../../components/StatusBadge";

const TABS = [
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
];

export default function PendingCompanies() {
  const [tab, setTab] = useState("pending");
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [busyId, setBusyId] = useState(null);

  const load = async (status) => {
    setLoading(true);
    const res = await api.get("/admin/companies", { params: { status } });
    setCompanies(res.data.companies);
    setLoading(false);
  };

  useEffect(() => {
    load(tab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const handleAction = async (id, action) => {
    setBusyId(id);
    setMessage("");
    try {
      await api.put(`/admin/companies/${id}/${action}`);
      setMessage(`Company ${action === "approve" ? "approved" : "rejected"}`);
      load(tab);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="page-container">
      <h2 className="section-title">Company Verification</h2>
      <p className="section-subtitle">
        Companies must be verified here before they're allowed to post jobs — this is the
        platform's first security checkpoint.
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
      ) : companies.length === 0 ? (
        <div className="empty-state">No companies in this category.</div>
      ) : (
        companies.map((c) => (
          <div className="card" key={c._id}>
            <div className="job-card-top">
              <div>
                <h3 className="card-title">{c.companyName}</h3>
                <p className="card-subtitle">
                  {c.industry || "Industry not specified"} · {c.email}
                </p>
              </div>
              <StatusBadge status={c.approvalStatus} />
            </div>
            {c.about && <p>{c.about}</p>}

            {c.approvalStatus === "pending" && (
              <div className="btn-row">
                <button
                  className="btn btn-success btn-sm"
                  disabled={busyId === c._id}
                  onClick={() => handleAction(c._id, "approve")}
                >
                  Approve
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  disabled={busyId === c._id}
                  onClick={() => handleAction(c._id, "reject")}
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

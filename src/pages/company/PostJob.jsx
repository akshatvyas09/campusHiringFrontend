import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

export default function PostJob() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    ctc: "",
    minCGPA: "",
    requiredSkills: "",
    openings: 1,
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      const res = await api.post("/companies/jobs", form);
      setSuccess(res.data.message);
      setTimeout(() => navigate("/company/jobs"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to post job");
    } finally {
      setSaving(false);
    }
  };

  const notApproved = user?.approvalStatus !== "approved";

  return (
    <div className="page-container">
      <h2 className="section-title">Post a Job</h2>
      <p className="section-subtitle">
        New job postings go through admin review before they become visible to students.
      </p>

      {notApproved && (
        <div className="alert alert-info">
          Your company account is still pending admin verification. You can fill this form,
          but submission will be blocked until your account is approved.
        </div>
      )}

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card form-wide">
        <form className="form form-wide" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Job Title</label>
            <input name="title" required value={form.title} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              required
              value={form.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Location</label>
              <input name="location" value={form.location} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>CTC / Package</label>
              <input
                name="ctc"
                placeholder="e.g. 6 LPA"
                value={form.ctc}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Openings</label>
              <input
                type="number"
                min="1"
                name="openings"
                value={form.openings}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Minimum CGPA Required</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                name="minCGPA"
                required
                value={form.minCGPA}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Required Skills (comma separated)</label>
              <input
                name="requiredSkills"
                placeholder="e.g. React, Node.js"
                value={form.requiredSkills}
                onChange={handleChange}
              />
            </div>
          </div>

          <button className="btn btn-primary" type="submit" disabled={saving || notApproved}>
            {saving ? "Submitting..." : "Submit for Admin Approval"}
          </button>
        </form>
      </div>
    </div>
  );
}

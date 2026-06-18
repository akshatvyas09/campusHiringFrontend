import React, { useEffect, useState } from "react";
import api, { resolveFileUrl } from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

export default function StudentProfile() {
  const { updateUser } = useAuth();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    rollNumber: "",
    branch: "",
    cgpa: "",
    skills: "",
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [profile, setProfile] = useState(null);

  const loadProfile = async () => {
    const res = await api.get("/students/profile");
    setProfile(res.data.profile);
    setForm({
      name: res.data.profile.name || "",
      phone: res.data.profile.phone || "",
      rollNumber: res.data.profile.rollNumber || "",
      branch: res.data.profile.branch || "",
      cgpa: res.data.profile.cgpa ?? "",
      skills: (res.data.profile.skills || []).join(", "),
    });
  };

  useEffect(() => {
    loadProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      const res = await api.put("/students/profile", form);
      setSuccess("Profile saved successfully");
      setProfile(res.data.profile);
      updateUser(res.data.profile);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e) => {
    e.preventDefault();
    if (!resumeFile) return;
    setError("");
    setSuccess("");
    setUploading(true);
    try {
      const data = new FormData();
      data.append("resume", resumeFile);
      const res = await api.post("/students/resume", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setSuccess("Resume uploaded successfully");
      setProfile((p) => ({ ...p, resumeUrl: res.data.resumeUrl, resumeOriginalName: res.data.resumeOriginalName }));
    } catch (err) {
      setError(err.response?.data?.message || "Resume upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="page-container">
      <h2 className="section-title">My Profile</h2>
      <p className="section-subtitle">
        Complete your profile with your CGPA, skills and resume so the eligibility engine can
        match you to the right jobs.
      </p>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {profile && (
        <div
          className={`alert ${profile.profileComplete ? "alert-success" : "alert-info"}`}
        >
          {profile.profileComplete
            ? "Your profile is complete and ready for job applications."
            : "Your profile is incomplete. Fill in branch, CGPA and at least one skill to apply for jobs."}
        </div>
      )}

      <div className="card form-wide">
        <h3 className="card-title">Profile Details</h3>
        <form className="form form-wide" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input name="name" value={form.name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Roll Number</label>
              <input name="rollNumber" value={form.rollNumber} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Branch / Department</label>
              <input name="branch" value={form.branch} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>CGPA (out of 10)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                name="cgpa"
                value={form.cgpa}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Skills (comma separated)</label>
            <input
              name="skills"
              placeholder="e.g. React, Node.js, MongoDB, Java"
              value={form.skills}
              onChange={handleChange}
            />
          </div>

          <button className="btn btn-primary" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </form>
      </div>

      <div className="card form-wide">
        <h3 className="card-title">Resume</h3>
        <p className="card-subtitle">Upload a PDF resume. This will be shared with companies when you apply.</p>

        {profile?.resumeUrl && (
          <p style={{ marginBottom: "0.8rem" }}>
            Current resume:{" "}
            <a href={resolveFileUrl(profile.resumeUrl)} target="_blank" rel="noreferrer">
              {profile.resumeOriginalName || "view resume"}
            </a>
          </p>
        )}

        <form className="btn-row" onSubmit={handleResumeUpload}>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setResumeFile(e.target.files[0])}
          />
          <button className="btn btn-accent" type="submit" disabled={uploading || !resumeFile}>
            {uploading ? "Uploading..." : "Upload Resume"}
          </button>
        </form>
      </div>
    </div>
  );
}

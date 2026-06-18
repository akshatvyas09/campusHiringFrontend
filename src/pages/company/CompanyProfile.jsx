import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

export default function CompanyProfile() {
  const { updateUser } = useAuth();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    companyName: "",
    industry: "",
    website: "",
    about: "",
  });
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get("/companies/profile").then((res) => {
      setProfile(res.data.profile);
      setForm({
        name: res.data.profile.name || "",
        phone: res.data.profile.phone || "",
        companyName: res.data.profile.companyName || "",
        industry: res.data.profile.industry || "",
        website: res.data.profile.website || "",
        about: res.data.profile.about || "",
      });
    });
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);
    try {
      const res = await api.put("/companies/profile", form);
      setSuccess("Profile updated");
      setProfile(res.data.profile);
      updateUser(res.data.profile);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-container">
      <h2 className="section-title">Company Profile</h2>

      {profile && (
        <div className={`alert ${profile.approvalStatus === "approved" ? "alert-success" : "alert-info"}`}>
          Verification status: <strong>{profile.approvalStatus}</strong>
          {profile.approvalStatus !== "approved" &&
            " — you'll be able to post jobs once the placement admin approves your account."}
        </div>
      )}

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card form-wide">
        <form className="form form-wide" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Contact Name</label>
              <input name="name" value={form.name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Company Name</label>
              <input name="companyName" value={form.companyName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Industry</label>
              <input name="industry" value={form.industry} onChange={handleChange} />
            </div>
          </div>

          <div className="form-group">
            <label>Website</label>
            <input name="website" value={form.website} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>About</label>
            <textarea name="about" value={form.about} onChange={handleChange} />
          </div>

          <button className="btn btn-primary" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}

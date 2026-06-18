import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [role, setRole] = useState("student");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    companyName: "",
    industry: "",
  });
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);
    try {
      const res = await api.post("/auth/register", { ...form, role });
      login(res.data.token, res.data.user);

      if (role === "company") {
        setInfo(res.data.message);
        setTimeout(() => navigate("/company/jobs"), 1500);
      } else {
        navigate("/student/profile");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container auth-page">
      <h2 className="section-title">Create an account</h2>

      <div className="auth-toggle">
        <button
          type="button"
          className={role === "student" ? "active" : ""}
          onClick={() => setRole("student")}
        >
          I'm a Student
        </button>
        <button
          type="button"
          className={role === "company" ? "active" : ""}
          onClick={() => setRole("company")}
        >
          I'm a Company
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {info && <div className="alert alert-success">{info}</div>}

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input name="name" required value={form.name} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" required value={form.email} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            required
            minLength={6}
            value={form.password}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange} />
        </div>

        {role === "company" && (
          <>
            <div className="form-group">
              <label>Company Name</label>
              <input
                name="companyName"
                required
                value={form.companyName}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Industry</label>
              <input name="industry" value={form.industry} onChange={handleChange} />
            </div>
            <p className="form-hint">
              Your company account will need to be verified by the placement admin before you
              can post jobs.
            </p>
          </>
        )}

        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>

      <p className="form-hint" style={{ marginTop: "1rem" }}>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
}

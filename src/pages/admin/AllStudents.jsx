import React, { useEffect, useState } from "react";
import api, { resolveFileUrl } from "../../api/axios";

export default function AllStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api
      .get("/admin/students")
      .then((res) => setStudents(res.data.students))
      .finally(() => setLoading(false));
  }, []);

  const filtered = students.filter((s) =>
    `${s.name} ${s.email} ${s.branch || ""}`.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="page-loader">Loading students...</div>;

  return (
    <div className="page-container">
      <h2 className="section-title">Registered Students</h2>
      <p className="section-subtitle">{students.length} students registered on the platform.</p>

      <input
        placeholder="Search by name, email or branch..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          maxWidth: "400px",
          padding: "0.6rem 0.8rem",
          border: "1px solid var(--border)",
          borderRadius: "6px",
          marginBottom: "1.2rem",
        }}
      />

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Branch</th>
              <th>CGPA</th>
              <th>Skills</th>
              <th>Resume</th>
              <th>Profile</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s._id}>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.branch || "-"}</td>
                <td>{s.cgpa ?? "-"}</td>
                <td>{(s.skills || []).join(", ") || "-"}</td>
                <td>
                  {s.resumeUrl ? (
                    <a href={resolveFileUrl(s.resumeUrl)} target="_blank" rel="noreferrer">
                      View
                    </a>
                  ) : (
                    "-"
                  )}
                </td>
                <td>
                  <span className={`badge ${s.profileComplete ? "badge-green" : "badge-yellow"}`}>
                    {s.profileComplete ? "Complete" : "Incomplete"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

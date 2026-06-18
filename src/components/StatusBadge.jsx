import React from "react";

const COLORS = {
  pending: "badge-yellow",
  approved: "badge-green",
  rejected: "badge-red",
  Applied: "badge-blue",
  Shortlisted: "badge-purple",
  Interview: "badge-orange",
  Selected: "badge-green",
  Rejected: "badge-red",
};

export default function StatusBadge({ status }) {
  const cls = COLORS[status] || "badge-gray";
  return <span className={`badge ${cls}`}>{status}</span>;
}

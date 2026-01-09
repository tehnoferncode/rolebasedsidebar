import React from "react";
import { Link } from "react-router-dom";

export default function AccessDeniedPage() {
  return (
    <div className="pageCard">
      <h2 style={{ marginTop: 0 }}>⛔ Access Denied</h2>
      <p>You don’t have permission to view this page.</p>
      <Link to="/role-dashboard">Go back to Dashboard</Link>
    </div>
  );
}

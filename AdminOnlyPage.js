import React from "react";

export default function AdminOnlyPage() {
  return (
    <div className="pageCard">
      <h2 style={{ marginTop: 0 }}>🔐 Admin Zone</h2>
      <p>This page is accessible only for <b>Admin</b> role.</p>
    </div>
  );
}

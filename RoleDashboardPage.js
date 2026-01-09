import React from "react";
import { getCurrentUser } from "../auth/authStore";

export default function RoleDashboardPage() {
  const user = getCurrentUser();

  return (
    <div className="pageCard">
      <h2 style={{ marginTop: 0 }}>📊 Dashboard</h2>
      <p>
        Welcome <b>{user.name}</b> — your current role is{" "}
        <b>{user.role}</b>.
      </p>
      <p>
        Use the role switcher in sidebar to test role-based navigation and route protection.
      </p>
    </div>
  );
}

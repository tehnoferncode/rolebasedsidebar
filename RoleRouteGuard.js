import React from "react";
import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../auth/authStore";

function RoleRouteGuard({ allowRoles = [], children }) {
  const user = getCurrentUser();

  const ok =
    allowRoles.length === 0 ? true : allowRoles.includes(user.role);

  if (!ok) return <Navigate to="/access-denied" replace />;

  return children;
}

export default RoleRouteGuard;

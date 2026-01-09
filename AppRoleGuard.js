import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import RoleAdminShell from "./layout/RoleAdminShell";
import RoleRouteGuard from "./guards/RoleRouteGuard";

import RoleDashboardPage from "./pages/RoleDashboardPage";
import AdminOnlyPage from "./pages/AdminOnlyPage";
import SellerOnlyPage from "./pages/SellerOnlyPage";
import UserOnlyPage from "./pages/UserOnlyPage";
import AccessDeniedPage from "./pages/AccessDeniedPage";

export default function AppRoleGuard() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/role-dashboard" replace />} />

        <Route element={<RoleAdminShell />}>
          <Route path="/role-dashboard" element={<RoleDashboardPage />} />

          <Route
            path="/admin-zone"
            element={
              <RoleRouteGuard allowRoles={["Admin"]}>
                <AdminOnlyPage />
              </RoleRouteGuard>
            }
          />

          <Route
            path="/seller-zone"
            element={
              <RoleRouteGuard allowRoles={["Seller"]}>
                <SellerOnlyPage />
              </RoleRouteGuard>
            }
          />

          <Route
            path="/user-zone"
            element={
              <RoleRouteGuard allowRoles={["User"]}>
                <UserOnlyPage />
              </RoleRouteGuard>
            }
          />

          <Route path="/access-denied" element={<AccessDeniedPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/role-dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

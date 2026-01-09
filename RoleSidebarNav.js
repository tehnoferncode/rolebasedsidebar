import React, { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { getCurrentUser, setCurrentUser } from "../auth/authStore";
import "../styles/roleSidebar.css";

function RoleSidebarNav({ isOpen, onClose }) {
  const [user, setUser] = useState(getCurrentUser());
  const location = useLocation();

  // auto close on route change (mobile)
  useEffect(() => {
    onClose?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const changeRole = (role) => {
    const updated = { ...user, role };
    setUser(updated);
    setCurrentUser(updated);
  };

  return (
    <aside className={`rsb ${isOpen ? "open" : ""}`}>
      <div className="rsb-brand">
        <div className="rsb-logo">TF</div>
        <div className="rsb-brandText">
          <div className="rsb-title">Technofern</div>
          <div className="rsb-sub">Role-Based Panel</div>
        </div>

        <button className="rsb-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>

      {/* Role Switcher (Demo purpose) */}
      <div className="rsb-roleBox">
        <div className="rsb-roleTop">
          <span className="rsb-label">Current Role</span>
          <span className="rsb-pill">{user.role}</span>
        </div>

        <div className="rsb-roleBtns">
          <button onClick={() => changeRole("Admin")} className="rsb-rbtn">
            Admin
          </button>
          <button onClick={() => changeRole("Seller")} className="rsb-rbtn">
            Seller
          </button>
          <button onClick={() => changeRole("User")} className="rsb-rbtn">
            User
          </button>
        </div>

        <div className="rsb-hint">
          Demo only: role is stored in <b>localStorage</b>.
        </div>
      </div>

      <nav className="rsb-menu">
        {/* Everyone */}
        <NavLink
          to="/role-dashboard"
          className={({ isActive }) => (isActive ? "rsb-item active" : "rsb-item")}
        >
          <span className="left">📊 Dashboard</span>
          <span className="right">›</span>
        </NavLink>

        {/* Admin only */}
        {user.role === "Admin" && (
          <NavLink
            to="/admin-zone"
            className={({ isActive }) => (isActive ? "rsb-item active" : "rsb-item")}
          >
            <span className="left">🔐 Admin Zone</span>
            <span className="right">›</span>
          </NavLink>
        )}

        {/* Seller only */}
        {user.role === "Seller" && (
          <NavLink
            to="/seller-zone"
            className={({ isActive }) => (isActive ? "rsb-item active" : "rsb-item")}
          >
            <span className="left">🛒 Seller Zone</span>
            <span className="right">›</span>
          </NavLink>
        )}

        {/* User only */}
        {user.role === "User" && (
          <NavLink
            to="/user-zone"
            className={({ isActive }) => (isActive ? "rsb-item active" : "rsb-item")}
          >
            <span className="left">👤 User Zone</span>
            <span className="right">›</span>
          </NavLink>
        )}
      </nav>
    </aside>
  );
}

export default RoleSidebarNav;

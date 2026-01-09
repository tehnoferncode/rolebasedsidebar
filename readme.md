# React Role-Based Sidebar & Protected Routes (Admin Panel)

This project demonstrates how **real admin panels** handle
**role-based navigation and route protection** using React.

Menus and pages are shown or hidden based on the **user role**
(Admin / Seller / User).

⚠️ This is **Phase A** implementation using **static roles**
stored in **localStorage** (best for learning fundamentals).

---

## 🚀 Features

- Role-based sidebar navigation
- Protected routes using role guard
- Admin / Seller / User role simulation
- Role stored in localStorage (persists after refresh)
- Responsive sidebar (desktop + mobile)
- Clean admin panel UI
- No backend required (Phase A)

---

## 🌍 Real-World Use Case

This pattern is used in:
- Admin dashboards
- CRM systems
- E-commerce admin panels
- SaaS products
- Internal company tools

Example:

Admin → Users, Roles, Settings
Seller → Products, Orders
User → Profile, Dashboard

## 📂 Project Structure

src/
│── AppRoleGuard.js
│
├── auth/
│ └── authStore.js
│
├── guards/
│ └── RoleRouteGuard.js
│
├── navigation/
│ └── RoleSidebarNav.js
│
├── layout/
│ └── RoleAdminShell.js
│
├── pages/
│ ├── RoleDashboardPage.js
│ ├── AdminOnlyPage.js
│ ├── SellerOnlyPage.js
│ ├── UserOnlyPage.js
│ └── AccessDeniedPage.js
│
└── styles/
└── roleSidebar.css

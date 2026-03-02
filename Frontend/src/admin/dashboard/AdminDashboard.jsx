import React from "react";
import { Outlet, useNavigate } from "react-router";
import "./AdminDashboard.css";

const AdminDashboardCard = () => {
  const navigate = useNavigate();

  return (
    <div className="admin-dashboard">

      <aside className="admin-sidebar">
        <h2>Admin Panel</h2>
        <ul>
          <li onClick={() => navigate("users")}>Users</li>
          <li onClick={() => navigate("books")}>Books</li>
          <li onClick={() => navigate("orders")}>Orders</li>
        </ul>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminDashboardCard;
import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router";
import "./AdminDashboard.css";
import { getCurrentUser } from "../adminService";
import { ROUTES } from "../../../rout/router";
import { Roles } from "../Role";

const AdminDashboardCard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState(""); 

  useEffect(() => {
    const checkRole = async () => {
      try {
        const user = await getCurrentUser();
        
        if (user.role !== Roles.ADMIN && user.role !== Roles.SUPERADMIN) {
          navigate(ROUTES.HOME, { replace: true });
        } else {
          setRole(user.role); 
          setLoading(false); 
        }
      } catch (error) {
        console.error(error);
        navigate(ROUTES.HOME, { replace: true });
      }
    };

    checkRole();
  }, [navigate]);

    if (loading) return <div>Loading...</div>;
  
  
  return (
    <div className="admin-dashboard">

      <aside className="admin-sidebar">
        <h2>Admin Panel</h2>
        <ul>
          <li onClick={() => navigate("users")}>Users</li>
          <li onClick={() => navigate("books")}>Books</li>
          <li onClick={() => navigate("orders")}>Orders</li>
          {role === Roles.SUPERADMIN && (
            <li onClick={() => navigate("balance")}>Contract</li>
          )}
        </ul>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminDashboardCard;
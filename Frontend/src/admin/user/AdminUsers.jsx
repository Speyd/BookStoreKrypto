import React, { useEffect, useState } from "react";
import { getUsers } from "../adminService";
import "./AdminUsers.css";
import AddUserForm from "../form/user/AddUserForm";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="users-container">
      <h2>Users</h2>

      <AddUserForm onSuccess={fetchUsers} />

      {users.map((user) => (
        <div key={user.id} className="user-card">
          <div className="user-info">
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminUsers;
import React, { useEffect, useState } from "react";
import { getUsers, getCurrentUser, changeUserRole } from "../adminService";
import "./AdminUsers.css";
import AddUserForm from "../form/user/AddUserForm";
import { Roles } from "../Role";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [role, setRole] = useState("");
  const [searchEmail, setSearchEmail] = useState("");

  const fetchUsers = async (email = "") => {
    try {
      const res = await getUsers(email);
      setUsers(res.data);

      const user = await getCurrentUser();
      setRole(user.role);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    try {
      if (newRole === Roles.SUPERADMIN && role !== Roles.SUPERADMIN) {
        alert("Only a SuperAdmin can assign the SuperAdmin role.");
        fetchUsers(searchEmail);
        return;
      }

      await changeUserRole(userId, { newRole });
      fetchUsers(searchEmail); 
    } catch (error) {
      console.error("Failed to change role:", error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchUsers(searchEmail);
  };

  return (
    <div className="users-container">
      <h2>Users</h2>

      {role === Roles.SUPERADMIN && <AddUserForm onSuccess={() => fetchUsers()} />}

      <form onSubmit={handleSearch} className="user-search-form">
        <input
          type="email"
          placeholder="Search by email"
          value={searchEmail}
          onChange={(e) => setSearchEmail(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {users.length === 0 && <p className="no-users">No users found.</p>}

      {users.map((user) => (
        <div key={user.id} className="user-card">
          <div className="user-info">
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p>
              <strong>Role:</strong>{" "}
              <select
                value={user.role}
                onChange={(e) => handleRoleChange(user.id, e.target.value)}
                disabled={role !== Roles.SUPERADMIN && user.role === Roles.SUPERADMIN}
              >
                {Object.values(Roles).map((r) => (
                  <option
                    key={r}
                    value={r}
                    disabled={r === Roles.SUPERADMIN && role !== Roles.SUPERADMIN} // ограничение
                  >
                    {r}
                  </option>
                ))}
              </select>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminUsers;
import React, { useState } from "react";
import "./AddUserForm.css";
import { addUser } from "../../adminService";
import { Roles } from "../../Role";

const AddUserForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: Roles.USER,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addUser(form);
    setForm({ email: "", password: "", role: Roles.USER });
    onSuccess();
  };

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      <h3>Add New User</h3>

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />

      <select
        name="role"
        value={form.role}
        onChange={(e) => setForm({ ...form, role: e.target.value })}
      >
        <option value="User">User</option>
        <option value="Admin">Admin</option>
      </select>

      <button type="submit">Add User</button>
    </form>
  );
};

export default AddUserForm;
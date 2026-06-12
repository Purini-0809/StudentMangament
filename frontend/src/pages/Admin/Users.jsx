import { useState } from "react";
import "../../styles/Dashboard.css";

function Users() {
  const [users] = useState([
    { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Student", status: "Active", joined: "2024-01-15" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Trainer", status: "Active", joined: "2024-02-20" },
    { id: 3, name: "Charlie Brown", email: "charlie@example.com", role: "Student", status: "Inactive", joined: "2024-03-10" },
    { id: 4, name: "Diana Prince", email: "diana@example.com", role: "Admin", status: "Active", joined: "2023-12-01" },
  ]);

  return (
    <div className="dashboard fade-in">
      <div className="dashboard-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "20px" }}>
        <div>
          <h1 className="dashboard-title">👥 Manage Users</h1>
          <p className="dashboard-subtitle">View and manage all platform users</p>
        </div>
        <button className="btn btn-primary">+ Add New User</button>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <div className="users-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="user-name-cell">👤 {user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge ${user.role.toLowerCase()}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>{user.joined}</td>
                    <td>
                      <span className={`status-badge ${user.status.toLowerCase()}`}>
                        {user.status}
                      </span>
                    </td>
                    <td style={{ display: "flex", gap: "8px" }}>
                      <button className="btn btn-secondary btn-small">Edit</button>
                      <button className="btn btn-outline btn-small">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Users;
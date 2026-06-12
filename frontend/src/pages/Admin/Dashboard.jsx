import { useState } from "react";
import "../../styles/Dashboard.css";

function Dashboard() {
  const [stats] = useState({
    totalUsers: 1523,
    totalCourses: 45,
    totalJobs: 238,
    activeStudents: 1245,
  });

  const [recentUsers] = useState([
    { id: 1, name: "John Doe", role: "Student", joinDate: "2 days ago", status: "Active" },
    { id: 2, name: "Jane Smith", role: "Trainer", joinDate: "1 week ago", status: "Active" },
    { id: 3, name: "Mike Johnson", role: "Student", joinDate: "3 days ago", status: "Active" },
    { id: 4, name: "Sarah Wilson", role: "Trainer", joinDate: "5 days ago", status: "Inactive" },
  ]);

  return (
    <div className="dashboard fade-in">
      {/* Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">⚙️ Admin Dashboard</h1>
        <p className="dashboard-subtitle">Manage users, courses, jobs, and platform operations</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{stats.totalUsers}</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-value">{stats.totalCourses}</div>
          <div className="stat-label">Courses</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💼</div>
          <div className="stat-value">{stats.totalJobs}</div>
          <div className="stat-label">Job Postings</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-value">{stats.activeStudents}</div>
          <div className="stat-label">Active Students</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Recent Users */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>👤 Recent Users</h2>
            <button className="btn btn-primary btn-small">View All Users</button>
          </div>

          <div className="users-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Join Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map((user) => (
                  <tr key={user.id}>
                    <td className="user-name-cell">{user.name}</td>
                    <td>
                      <span className={`role-badge ${user.role.toLowerCase()}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>{user.joinDate}</td>
                    <td>
                      <span className={`status-badge ${user.status.toLowerCase()}`}>
                        {user.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-secondary btn-small">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Management Panels */}
        <section className="dashboard-section">
          <h2>🛠️ Management Panel</h2>
          <div className="admin-grid">
            <div className="admin-card">
              <div className="admin-icon">👥</div>
              <h4>User Management</h4>
              <p>Add, edit, or remove users</p>
              <ul>
                <li>✓ View all users</li>
                <li>✓ Manage permissions</li>
                <li>✓ Suspend accounts</li>
              </ul>
              <button className="btn btn-primary btn-small">Manage Users</button>
            </div>
            <div className="admin-card">
              <div className="admin-icon">📚</div>
              <h4>Course Management</h4>
              <p>Create and manage courses</p>
              <ul>
                <li>✓ Add new courses</li>
                <li>✓ Approve content</li>
                <li>✓ Monitor enrollments</li>
              </ul>
              <button className="btn btn-primary btn-small">Manage Courses</button>
            </div>
            <div className="admin-card">
              <div className="admin-icon">💼</div>
              <h4>Job Postings</h4>
              <p>Manage job listings</p>
              <ul>
                <li>✓ Post jobs</li>
                <li>✓ Review applications</li>
                <li>✓ Match candidates</li>
              </ul>
              <button className="btn btn-primary btn-small">Manage Jobs</button>
            </div>
            <div className="admin-card">
              <div className="admin-icon">📊</div>
              <h4>Analytics & Reports</h4>
              <p>Platform insights and reports</p>
              <ul>
                <li>✓ View statistics</li>
                <li>✓ Generate reports</li>
                <li>✓ Track trends</li>
              </ul>
              <button className="btn btn-primary btn-small">View Reports</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
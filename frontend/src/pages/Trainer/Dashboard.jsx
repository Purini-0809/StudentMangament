import { useState } from "react";
import "../../styles/Dashboard.css";

function Dashboard() {
  const [stats] = useState({
    totalCourses: 8,
    totalStudents: 456,
    pendingEvaluations: 12,
    assignmentsDue: 5,
  });

  const [assignments] = useState([
    { id: 1, title: "Build React Project", course: "React Fundamentals", dueDate: "2 days", submissions: 38 },
    { id: 2, title: "Python OOP Assignment", course: "Python Advanced", dueDate: "5 days", submissions: 42 },
    { id: 3, title: "Database Design Project", course: "Database Design", dueDate: "1 week", submissions: 35 },
  ]);

  return (
    <div className="dashboard fade-in">
      {/* Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">👨‍🏫 Trainer Dashboard</h1>
        <p className="dashboard-subtitle">Manage courses, assignments, and student evaluations</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-value">{stats.totalCourses}</div>
          <div className="stat-label">Active Courses</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{stats.totalStudents}</div>
          <div className="stat-label">Total Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✏️</div>
          <div className="stat-value">{stats.pendingEvaluations}</div>
          <div className="stat-label">Pending Reviews</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-value">{stats.assignmentsDue}</div>
          <div className="stat-label">Assignments Due</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Active Assignments */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>📝 Active Assignments</h2>
            <button className="btn btn-primary btn-small">+ Create New</button>
          </div>

          <div className="assignment-list">
            {assignments.map((assignment) => (
              <div key={assignment.id} className="assignment-item">
                <div className="assignment-info">
                  <h4>{assignment.title}</h4>
                  <p>{assignment.course}</p>
                </div>
                <div className="assignment-stats">
                  <span className="submissions">📤 {assignment.submissions} submissions</span>
                  <span className="due-badge">⏰ {assignment.dueDate}</span>
                </div>
                <button className="btn btn-secondary btn-small">Review</button>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="dashboard-section">
          <h2>⚡ Quick Actions</h2>
          <div className="actions-grid">
            <div className="action-card">
              <div className="action-icon">📌</div>
              <h4>Create Assignment</h4>
              <p>Set new tasks for students</p>
              <button className="btn btn-outline btn-small">Create</button>
            </div>
            <div className="action-card">
              <div className="action-icon">⭐</div>
              <h4>Grade Submissions</h4>
              <p>Review and grade student work</p>
              <button className="btn btn-outline btn-small">Grade</button>
            </div>
            <div className="action-card">
              <div className="action-icon">📊</div>
              <h4>View Analytics</h4>
              <p>Check course performance</p>
              <button className="btn btn-outline btn-small">Analyze</button>
            </div>
            <div className="action-card">
              <div className="action-icon">💬</div>
              <h4>Message Students</h4>
              <p>Send announcements</p>
              <button className="btn btn-outline btn-small">Message</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
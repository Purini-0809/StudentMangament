import { useState } from "react";
import "../../styles/Assignments.css";

function Assignments() {
  const [assignments] = useState([
    {
      id: 1,
      title: "React Hooks Project",
      course: "React Fundamentals",
      dueDate: "2024-06-15",
      submissions: 38,
      graded: 15,
      status: "active",
    },
    {
      id: 2,
      title: "Python OOP Assignment",
      course: "Python Advanced",
      dueDate: "2024-06-18",
      submissions: 42,
      graded: 30,
      status: "active",
    },
    {
      id: 3,
      title: "Database Design Project",
      course: "Database Design",
      dueDate: "2024-05-20",
      submissions: 35,
      graded: 35,
      status: "closed",
    },
  ]);

  return (
    <div className="assignments-page fade-in">
      <div className="dashboard-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "20px" }}>
        <div>
          <h1 className="dashboard-title">📝 Manage Assignments</h1>
          <p className="dashboard-subtitle">Create and grade student assignments</p>
        </div>
        <button className="btn btn-primary">+ Create New Assignment</button>
      </div>

      <div className="assignments-grid">
        {assignments.map((assignment) => (
          <div key={assignment.id} className="assignment-card">
            <div className="assignment-card-header">
              <div className="assignment-icon">📋</div>
              <span className={`badge ${assignment.status === "active" ? "badge-success" : "badge-warning"}`}>
                {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
              </span>
            </div>
            <div className="assignment-card-body">
              <h3>{assignment.title}</h3>
              <p className="course-name">📚 {assignment.course}</p>
              <div className="stats-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginTop: "16px" }}>
                <div className="stat-box" style={{ background: "#f0f4ff", padding: "12px", borderRadius: "8px", textAlign: "center" }}>
                  <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#667eea" }}>{assignment.submissions}</div>
                  <div style={{ fontSize: "0.85rem", color: "#64748b" }}>Submissions</div>
                </div>
                <div className="stat-box" style={{ background: "#ecfdf5", padding: "12px", borderRadius: "8px", textAlign: "center" }}>
                  <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#10b981" }}>{assignment.graded}</div>
                  <div style={{ fontSize: "0.85rem", color: "#64748b" }}>Graded</div>
                </div>
              </div>
              <p style={{ marginTop: "16px", color: "#64748b", fontSize: "0.9rem" }}>📅 Due: {assignment.dueDate}</p>
            </div>
            <div className="assignment-card-footer" style={{ display: "flex", gap: "12px" }}>
              <button className="btn btn-secondary" style={{ flex: 1 }}>📊 View Submissions</button>
              <button className="btn btn-primary" style={{ flex: 1 }}>✏️ Grade</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Assignments;
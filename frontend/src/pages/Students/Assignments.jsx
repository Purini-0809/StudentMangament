import { useState } from "react";
import "../../styles/Assignments.css";

function Assignments() {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [assignments] = useState([
    {
      id: 1,
      title: "React Hooks Project",
      course: "React Fundamentals",
      dueDate: "2024-06-15",
      status: "pending",
      points: 100,
      description: "Build a todo app with React hooks",
    },
    {
      id: 2,
      title: "Python OOP Assignment",
      course: "Python Advanced",
      dueDate: "2024-06-18",
      status: "submitted",
      points: 80,
      description: "Create a class hierarchy for animals",
      grade: 85,
    },
    {
      id: 3,
      title: "Database Design Project",
      course: "Database Design",
      dueDate: "2024-06-20",
      status: "pending",
      points: 100,
      description: "Design ER diagram for e-commerce",
    },
    {
      id: 4,
      title: "UI/UX Case Study",
      course: "UI/UX Design Principles",
      dueDate: "2024-06-12",
      status: "graded",
      points: 100,
      description: "Redesign a landing page",
      grade: 92,
    },
  ]);

  const filteredAssignments = assignments.filter((assignment) => {
    const matchesFilter =
      filter === "all" || assignment.status === filter;
    const matchesSearch =
      !searchQuery ||
      assignment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assignment.course.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return <span className="badge badge-warning">Pending</span>;
      case "submitted":
        return <span className="badge badge-primary">Submitted</span>;
      case "graded":
        return <span className="badge badge-success">Graded</span>;
      default:
        return null;
    }
  };

  const getDaysLeft = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diff = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
    if (diff < 0) return "Overdue";
    if (diff === 0) return "Due Today";
    return `${diff} days left`;
  };

  return (
    <div className="assignments-page fade-in">
      <div className="dashboard-header">
        <h1 className="dashboard-title">📝 My Assignments</h1>
        <p className="dashboard-subtitle">Track and submit your assignments</p>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search assignments..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-buttons">
          {["all", "pending", "submitted", "graded"].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Assignments Grid */}
      <div className="assignments-grid">
        {filteredAssignments.map((assignment) => (
          <div key={assignment.id} className="assignment-card">
            <div className="assignment-card-header">
              <div className="assignment-icon">
                {assignment.status === "pending" && "📋"}
                {assignment.status === "submitted" && "📤"}
                {assignment.status === "graded" && "✅"}
              </div>
              {getStatusBadge(assignment.status)}
            </div>
            <div className="assignment-card-body">
              <h3>{assignment.title}</h3>
              <p className="course-name">📚 {assignment.course}</p>
              <p className="assignment-desc">{assignment.description}</p>
              <div className="assignment-meta">
                <span className="due-date">
                  ⏰ {getDaysLeft(assignment.dueDate)}
                </span>
                <span className="points">🎯 {assignment.points} pts</span>
              </div>
              {assignment.grade && (
                <div className="grade-display">
                  <span className="grade-label">Grade:</span>
                  <span className="grade-value">{assignment.grade}%</span>
                </div>
              )}
            </div>
            <div className="assignment-card-footer">
              {assignment.status === "pending" && (
                <button className="btn btn-primary btn-full">
                  📤 Submit Assignment
                </button>
              )}
              {assignment.status === "submitted" && (
                <button className="btn btn-secondary btn-full" disabled>
                  ⏳ Waiting for Grade
                </button>
              )}
              {assignment.status === "graded" && (
                <button className="btn btn-outline btn-full">
                  📄 View Feedback
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredAssignments.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No assignments found</h3>
          <p>Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}

export default Assignments;
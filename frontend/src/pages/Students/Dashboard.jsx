import { useState } from "react";
import "../../styles/Dashboard.css";

function Dashboard() {
  const [stats] = useState({
    enrolledCourses: 5,
    completionRate: 75,
    assignmentsDue: 3,
    jobApplications: 2,
  });

  const [courses] = useState([
    {
      id: 1,
      icon: "📱",
      title: "React.js Fundamentals",
      progress: 85,
      modules: 12,
      completed: 10,
      dueDate: "2 days left",
    },
    {
      id: 2,
      icon: "🐍",
      title: "Python Advanced",
      progress: 60,
      modules: 15,
      completed: 9,
      dueDate: "5 days left",
    },
    {
      id: 3,
      icon: "🗄️",
      title: "Database Design",
      progress: 45,
      modules: 10,
      completed: 5,
      dueDate: "1 week left",
    },
  ]);

  const [recentActivities] = useState([
    { id: 1, type: "assignment", title: "Quiz: React Hooks", date: "Today", status: "Completed" },
    { id: 2, type: "course", title: "New module: Advanced Python", date: "Yesterday", status: "Active" },
    { id: 3, type: "job", title: "Job opportunity: Senior Developer", date: "2 days ago", status: "New" },
    { id: 4, type: "assignment", title: "Project: Build Todo App", date: "3 days ago", status: "In Progress" },
  ]);

  return (
    <div className="dashboard fade-in">
      {/* Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">👋 Welcome Back!</h1>
        <p className="dashboard-subtitle">Track your learning progress and stay updated with assignments</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-value">{stats.enrolledCourses}</div>
          <div className="stat-label">Enrolled Courses</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-value">{stats.completionRate}%</div>
          <div className="stat-label">Completion Rate</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-value">{stats.assignmentsDue}</div>
          <div className="stat-label">Assignments Due</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💼</div>
          <div className="stat-value">{stats.jobApplications}</div>
          <div className="stat-label">Job Applications</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Ongoing Courses */}
        <section className="dashboard-section">
          <div className="section-header">
            <h2>📖 Your Courses</h2>
            <a href="/student/courses" className="btn btn-secondary btn-small">
              View All →
            </a>
          </div>

          <div className="courses-container">
            {courses.map((course) => (
              <div key={course.id} className="course-progress-card">
                <div className="course-header">
                  <span className="course-icon">{course.icon}</span>
                  <h3>{course.title}</h3>
                </div>

                <p className="course-meta">
                  {course.completed} of {course.modules} modules completed
                </p>

                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${course.progress}%` }}></div>
                </div>

                <div className="progress-text">
                  <span>{course.progress}% Complete</span>
                  <span className="due-date">{course.dueDate}</span>
                </div>

                <button className="btn btn-primary btn-small">Continue Learning →</button>
              </div>
            ))}
          </div>
        </section>

        {/* Two Column Layout */}
        <div className="dashboard-grid">
          {/* Recent Activity */}
          <section className="dashboard-section">
            <h2>⏱️ Recent Activity</h2>

            <div className="activity-list">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="activity-item">
                  <div className="activity-icon">
                    {activity.type === "assignment" && "✏️"}
                    {activity.type === "course" && "📚"}
                    {activity.type === "job" && "💼"}
                  </div>
                  <div className="activity-content">
                    <h4>{activity.title}</h4>
                    <p>{activity.date}</p>
                  </div>
                  <span className={`badge badge-${activity.status === "Completed" ? "success" : activity.status === "In Progress" ? "warning" : "info"}`}>
                    {activity.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Tips */}
          <section className="dashboard-section">
            <h2>💡 Quick Tips</h2>

            <div className="tips-container">
              <div className="tip-card">
                <div className="tip-icon">🎯</div>
                <h4>Stay Consistent</h4>
                <p>Complete at least one module per day to maintain momentum</p>
              </div>

              <div className="tip-card">
                <div className="tip-icon">🤝</div>
                <h4>Join Study Groups</h4>
                <p>Collaborate with peers to enhance your learning</p>
              </div>

              <div className="tip-card">
                <div className="tip-icon">🏆</div>
                <h4>Earn Badges</h4>
                <p>Complete milestones and earn achievement badges</p>
              </div>

              <div className="tip-card">
                <div className="tip-icon">📞</div>
                <h4>Get Help</h4>
                <p>Reach out to mentors anytime you're stuck</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
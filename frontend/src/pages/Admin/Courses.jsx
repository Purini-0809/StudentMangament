import { useState } from "react";
import "../../styles/Courses.css";

function Courses() {
  const [courses] = useState([
    { id: 1, title: "React Fundamentals", instructor: "John Doe", category: "Frontend", students: 2458, status: "Published" },
    { id: 2, title: "Python Advanced", instructor: "Jane Smith", category: "Backend", students: 1825, status: "Published" },
    { id: 3, title: "Database Design", instructor: "Mike Johnson", category: "Database", students: 1542, status: "Draft" },
  ]);

  return (
    <div className="courses-page fade-in">
      <div className="dashboard-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "20px" }}>
        <div>
          <h1 className="dashboard-title">📚 Manage Courses</h1>
          <p className="dashboard-subtitle">Create and manage all courses</p>
        </div>
        <button className="btn btn-primary">+ Create New Course</button>
      </div>

      <div className="courses-grid" style={{ marginTop: "40px" }}>
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <div className="course-card-header">
              <div className="course-image" style={{ display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem" }}>
                📚
              </div>
              <span className={`badge ${course.status === "Published" ? "badge-success" : "badge-warning"}`}>
                {course.status}
              </span>
            </div>
            <div className="course-card-content">
              <h3 className="course-title">{course.title}</h3>
              <p className="course-instructor">👨‍🏫 {course.instructor}</p>
              <div className="course-meta" style={{ marginTop: "12px" }}>
                <span>🏷️ {course.category}</span>
                <span>👥 {course.students.toLocaleString()} students</span>
              </div>
              <div className="course-footer" style={{ marginTop: "20px", display: "flex", gap: "12px" }}>
                <button className="btn btn-secondary" style={{ flex: 1 }}>Edit</button>
                <button className="btn btn-primary" style={{ flex: 1 }}>View</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
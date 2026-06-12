import { useState } from "react";
import "../../styles/Dashboard.css";

function Evaluate() {
  const [submissions] = useState([
    {
      id: 1,
      student: "Alice Johnson",
      assignment: "React Hooks Project",
      course: "React Fundamentals",
      submittedAt: "2024-06-10",
      status: "pending",
    },
    {
      id: 2,
      student: "Bob Smith",
      assignment: "Python OOP Assignment",
      course: "Python Advanced",
      submittedAt: "2024-06-11",
      status: "pending",
    },
    {
      id: 3,
      student: "Charlie Brown",
      assignment: "React Hooks Project",
      course: "React Fundamentals",
      submittedAt: "2024-06-09",
      status: "graded",
      grade: 90,
    },
  ]);

  return (
    <div className="dashboard fade-in">
      <div className="dashboard-header">
        <h1 className="dashboard-title">✏️ Evaluate Submissions</h1>
        <p className="dashboard-subtitle">Grade and provide feedback to students</p>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <div className="users-table">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Assignment</th>
                  <th>Course</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub) => (
                  <tr key={sub.id}>
                    <td className="user-name-cell">👤 {sub.student}</td>
                    <td>{sub.assignment}</td>
                    <td>{sub.course}</td>
                    <td>{sub.submittedAt}</td>
                    <td>
                      {sub.status === "pending" ? (
                        <span className="badge badge-warning">Pending</span>
                      ) : (
                        <span className="badge badge-success">
                          Graded: {sub.grade}%
                        </span>
                      )}
                    </td>
                    <td>
                      <button className="btn btn-primary btn-small">
                        {sub.status === "pending" ? "Grade" : "View"}
                      </button>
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

export default Evaluate;
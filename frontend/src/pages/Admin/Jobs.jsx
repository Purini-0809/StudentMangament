import { useState } from "react";
import "../../styles/Jobs.css";

function Jobs() {
  const [jobs] = useState([
    { id: 1, title: "Frontend Developer Intern", company: "TechCorp", location: "Remote", type: "Internship", status: "Active", applications: 45 },
    { id: 2, title: "Python Developer", company: "DataFlow", location: "San Francisco, CA", type: "Full-time", status: "Active", applications: 78 },
    { id: 3, title: "UI/UX Designer", company: "DesignHub", location: "New York, NY", type: "Part-time", status: "Closed", applications: 32 },
  ]);

  return (
    <div className="jobs-page fade-in">
      <div className="dashboard-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "20px" }}>
        <div>
          <h1 className="dashboard-title">💼 Manage Job Postings</h1>
          <p className="dashboard-subtitle">Create and manage job listings</p>
        </div>
        <button className="btn btn-primary">+ Post New Job</button>
      </div>

      <div className="jobs-list">
        {jobs.map((job) => (
          <div key={job.id} className="job-card">
            <div className="job-header">
              <div className="company-logo">{job.company.charAt(0)}</div>
              <div className="job-info">
                <h3>{job.title}</h3>
                <p className="company-name">🏢 {job.company}</p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
                <span className={`badge ${job.status === "Active" ? "badge-success" : "badge-warning"}`}>
                  {job.status}
                </span>
                <span style={{ fontSize: "0.9rem", color: "#64748b" }}>
                  📝 {job.applications} applications
                </span>
              </div>
            </div>
            <div className="job-details">
              <div className="job-meta">
                <span className="meta-item">📍 {job.location}</span>
                <span className="meta-item">⏰ {job.type}</span>
              </div>
            </div>
            <div className="job-footer">
              <button className="btn btn-secondary">Edit</button>
              <button className="btn btn-primary">View Applications</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Jobs;
import { useState } from "react";
import "../../styles/Jobs.css";

function Jobs() {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const [jobs] = useState([
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "TechCorp",
      location: "Remote",
      type: "Internship",
      salary: "$25/hr",
      posted: "2 days ago",
      skills: ["React", "JavaScript", "CSS"],
      description: "Join our team to build amazing user interfaces",
    },
    {
      id: 2,
      title: "Python Developer",
      company: "DataFlow",
      location: "San Francisco, CA",
      type: "Full-time",
      salary: "$120k/year",
      posted: "1 week ago",
      skills: ["Python", "Django", "SQL"],
      description: "Build scalable backend systems",
    },
    {
      id: 3,
      title: "UI/UX Designer",
      company: "DesignHub",
      location: "New York, NY",
      type: "Part-time",
      salary: "$50/hr",
      posted: "3 days ago",
      skills: ["Figma", "UI Design", "Prototyping"],
      description: "Create beautiful and intuitive user experiences",
    },
    {
      id: 4,
      title: "Full Stack Developer",
      company: "StartupX",
      location: "Remote",
      type: "Full-time",
      salary: "$95k/year",
      posted: "5 days ago",
      skills: ["React", "Node.js", "MongoDB"],
      description: "Join a fast-growing startup",
    },
  ]);

  const filteredJobs = jobs.filter((job) => {
    const matchesFilter =
      filter === "all" || job.type.toLowerCase() === filter.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some((s) =>
        s.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="jobs-page fade-in">
      <div className="dashboard-header">
        <h1 className="dashboard-title">💼 Job Opportunities</h1>
        <p className="dashboard-subtitle">Find your dream job</p>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search jobs, companies, or skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-buttons">
          {["all", "full-time", "part-time", "internship"].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1).replace("-", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Jobs List */}
      <div className="jobs-list">
        {filteredJobs.map((job) => (
          <div key={job.id} className="job-card">
            <div className="job-header">
              <div className="company-logo">
                {job.company.charAt(0)}
              </div>
              <div className="job-info">
                <h3>{job.title}</h3>
                <p className="company-name">🏢 {job.company}</p>
              </div>
              <div className="job-posted">{job.posted}</div>
            </div>

            <div className="job-details">
              <div className="job-meta">
                <span className="meta-item">📍 {job.location}</span>
                <span className="meta-item">⏰ {job.type}</span>
                <span className="meta-item">💰 {job.salary}</span>
              </div>

              <p className="job-description">{job.description}</p>

              <div className="skills-list">
                {job.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>

            <div className="job-footer">
              <button className="btn btn-outline">📄 Save Job</button>
              <button className="btn btn-primary">🚀 Apply Now</button>
            </div>
          </div>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No jobs found</h3>
          <p>Try adjusting your filters or search query</p>
        </div>
      )}
    </div>
  );
}

export default Jobs;
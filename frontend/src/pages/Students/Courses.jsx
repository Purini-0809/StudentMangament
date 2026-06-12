import { useState } from "react";
import "../../styles/Courses.css";

function Courses() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("popular");

  const [courses] = useState([
    {
      id: 1,
      icon: "⚛️",
      title: "React.js Fundamentals",
      instructor: "John Doe",
      category: "frontend",
      difficulty: "Beginner",
      students: 2458,
      rating: 4.8,
      price: "Free",
      duration: "8 weeks",
      description: "Learn React from scratch. Build interactive web applications.",
      skills: ["React", "JavaScript", "JSX"],
      isEnrolled: true,
    },
    {
      id: 2,
      icon: "🐍",
      title: "Python Advanced Programming",
      instructor: "Jane Smith",
      category: "backend",
      difficulty: "Advanced",
      students: 1825,
      rating: 4.9,
      price: "Free",
      duration: "10 weeks",
      description: "Master advanced Python concepts and best practices.",
      skills: ["Python", "OOP", "Design Patterns"],
      isEnrolled: false,
    },
    {
      id: 3,
      icon: "🗄️",
      title: "Database Design & SQL",
      instructor: "Mike Johnson",
      category: "database",
      difficulty: "Intermediate",
      students: 1542,
      rating: 4.7,
      price: "Free",
      duration: "6 weeks",
      description: "Master database design, normalization, and SQL queries.",
      skills: ["SQL", "Database Design", "Optimization"],
      isEnrolled: true,
    },
    {
      id: 4,
      icon: "🎨",
      title: "UI/UX Design Principles",
      instructor: "Sarah Wilson",
      category: "design",
      difficulty: "Beginner",
      students: 3124,
      rating: 4.6,
      price: "Free",
      duration: "7 weeks",
      description: "Create beautiful and user-friendly interfaces.",
      skills: ["Design", "Figma", "UX Research"],
      isEnrolled: false,
    },
    {
      id: 5,
      icon: "☁️",
      title: "Cloud Computing with AWS",
      instructor: "David Lee",
      category: "devops",
      difficulty: "Intermediate",
      students: 2156,
      rating: 4.8,
      price: "Free",
      duration: "9 weeks",
      description: "Learn cloud infrastructure and deployment on AWS.",
      skills: ["AWS", "Cloud", "DevOps"],
      isEnrolled: false,
    },
    {
      id: 6,
      icon: "🤖",
      title: "Machine Learning Basics",
      instructor: "Emily Chen",
      category: "ai",
      difficulty: "Advanced",
      students: 1234,
      rating: 4.9,
      price: "Free",
      duration: "12 weeks",
      description: "Introduction to ML algorithms and implementation.",
      skills: ["ML", "Python", "Data Science"],
      isEnrolled: false,
    },
  ]);

  const categories = [
    { id: "all", label: "All Courses", icon: "📚" },
    { id: "frontend", label: "Frontend", icon: "🎨" },
    { id: "backend", label: "Backend", icon: "⚙️" },
    { id: "database", label: "Database", icon: "🗄️" },
    { id: "design", label: "Design", icon: "✨" },
    { id: "devops", label: "DevOps", icon: "☁️" },
    { id: "ai", label: "AI/ML", icon: "🤖" },
  ];

  const filteredCourses = courses
    .filter((course) => {
      if (selectedCategory !== "all" && course.category !== selectedCategory) {
        return false;
      }
      if (searchQuery && !course.title.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "popular") return b.students - a.students;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "newest") return b.id - a.id;
      return 0;
    });

  return (
    <div className="courses-page">
      {/* Header */}
      <div className="courses-header">
        <h1>📚 Explore Courses</h1>
        <p>Discover and enroll in courses to enhance your skills</p>
      </div>

      {/* Search Bar */}
      <div className="search-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Content Container */}
      <div className="courses-container-wrapper">
        {/* Sidebar - Categories */}
        <aside className="courses-sidebar">
          <div className="sidebar-section">
            <h3>Categories</h3>
            <div className="category-list">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`category-btn ${selectedCategory === cat.id ? "active" : ""}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <span className="cat-icon">{cat.icon}</span>
                  <span className="cat-label">{cat.label}</span>
                  {cat.id !== "all" && (
                    <span className="cat-count">
                      {courses.filter((c) => c.category === cat.id).length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <h3>Difficulty</h3>
            <div className="difficulty-list">
              {["Beginner", "Intermediate", "Advanced"].map((level) => (
                <label key={level} className="filter-label">
                  <input type="checkbox" />
                  <span>{level}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <h3>Price</h3>
            <div className="price-list">
              <label className="filter-label">
                <input type="checkbox" defaultChecked />
                <span>Free</span>
              </label>
              <label className="filter-label">
                <input type="checkbox" />
                <span>Paid</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="courses-main">
          {/* Sort Options */}
          <div className="sort-section">
            <p className="results-count">
              {filteredCourses.length} courses found
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rating</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          {/* Courses Grid */}
          <div className="courses-grid">
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <div key={course.id} className="course-card">
                  {/* Card Header */}
                  <div className="course-card-header">
                    <div className="course-image">
                      <span className="course-icon-large">{course.icon}</span>
                    </div>
                    {course.isEnrolled && (
                      <div className="enrolled-badge">✓ Enrolled</div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="course-card-content">
                    <div className="course-header-info">
                      <h3 className="course-title">{course.title}</h3>
                      <p className="course-instructor">by {course.instructor}</p>
                    </div>

                    <p className="course-description">{course.description}</p>

                    {/* Difficulty & Duration */}
                    <div className="course-meta">
                      <span className={`difficulty ${course.difficulty.toLowerCase()}`}>
                        {course.difficulty}
                      </span>
                      <span className="duration">⏱️ {course.duration}</span>
                    </div>

                    {/* Skills */}
                    <div className="skills-badges">
                      {course.skills.map((skill, idx) => (
                        <span key={idx} className="skill-badge">
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Rating & Students */}
                    <div className="course-stats">
                      <div className="rating">
                        <span className="stars">⭐ {course.rating}</span>
                        <span className="students">👥 {course.students.toLocaleString()} students</span>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="course-footer">
                      <span className="price">{course.price}</span>
                      <button
                        className={`btn ${
                          course.isEnrolled ? "btn-secondary" : "btn-primary"
                        } btn-small`}
                      >
                        {course.isEnrolled ? "Continue" : "Enroll Now"}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results">
                <div className="no-results-icon">🔍</div>
                <h3>No courses found</h3>
                <p>Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default Courses;
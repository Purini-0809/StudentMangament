import { useContext, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/Navbar.css";

function Navbar() {
  const { logout, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const getUserRole = () => {
    if (location.pathname.includes("/student")) return "student";
    if (location.pathname.includes("/trainer")) return "trainer";
    if (location.pathname.includes("/admin")) return "admin";
    return "user";
  };

  const navItems = {
    student: [
      { label: "Dashboard", path: "/student" },
      { label: "Courses", path: "/student/courses" },
      { label: "Assignments", path: "/student/assignments" },
      { label: "Jobs", path: "/student/jobs" },
    ],
    trainer: [
      { label: "Dashboard", path: "/trainer" },
      { label: "Assignments", path: "/trainer/assignments" },
      { label: "Evaluate", path: "/trainer/evaluate" },
    ],
    admin: [
      { label: "Dashboard", path: "/admin" },
      { label: "Users", path: "/admin/users" },
      { label: "Courses", path: "/admin/courses" },
      { label: "Jobs", path: "/admin/jobs" },
    ],
  };

  const currentNavItems = navItems[getUserRole()] || [];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" onClick={() => navigate("/")}>
          <span className="logo-icon">📚</span>
          <span className="logo-text">EduLearn</span>
        </div>

        {/* Navigation Links */}
        <div className="navbar-menu">
          {currentNavItems.map((item) => (
            <a
              key={item.path}
              href={item.path}
              className={`nav-link ${location.pathname === item.path ? "active" : ""}`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Section */}
        <div className="navbar-right">
          {/* Notifications */}
          <div className="notification-bell" onClick={() => setNotificationsOpen(!notificationsOpen)}>
            <span className="bell-icon">🔔</span>
            <span className="notification-badge">3</span>
            {notificationsOpen && (
              <div className="notification-dropdown">
                <div className="notification-item">New assignment posted</div>
                <div className="notification-item">Course updated</div>
                <div className="notification-item">Job opportunity available</div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="profile-section">
            <div
              className="profile-avatar"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <span className="avatar-icon">👤</span>
            </div>
            {dropdownOpen && (
              <div className="dropdown-menu">
                <div className="user-info">
                  <p className="user-name">{user?.name || "User"}</p>
                  <p className="user-role">{getUserRole()}</p>
                </div>
                <hr />
                <a href="#profile" className="dropdown-item">
                  👤 Profile
                </a>
                <a href="#settings" className="dropdown-item">
                  ⚙️ Settings
                </a>
                <a href="#help" className="dropdown-item">
                  ❓ Help & Support
                </a>
                <hr />
                <button onClick={handleLogout} className="dropdown-item logout-btn">
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
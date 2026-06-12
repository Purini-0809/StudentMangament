import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";

import StudentDashboard from "./pages/Students/Dashboard";
import StudentCourses from "./pages/Students/Courses";
import StudentAssignments from "./pages/Students/Assignments";
import StudentJobs from "./pages/Students/Jobs";

import TrainerDashboard from "./pages/Trainer/Dashboard";
import TrainerAssignments from "./pages/Trainer/Assignments";
import TrainerEvaluate from "./pages/Trainer/Evaluate";

import AdminDashboard from "./pages/Admin/Dashboard";
import AdminUsers from "./pages/Admin/Users";
import AdminCourses from "./pages/Admin/Courses";
import AdminJobs from "./pages/Admin/Jobs";

import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

import "./styles/Global.css";
import "./App.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Authentication Routes - No Navbar */}
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes with Navbar */}
          <Route
            path="/student/*"
            element={
              <ProtectedRoute>
                <Navbar />
                <div className="container">
                  <Routes>
                    <Route path="/" element={<StudentDashboard />} />
                    <Route path="/courses" element={<StudentCourses />} />
                    <Route path="/assignments" element={<StudentAssignments />} />
                    <Route path="/jobs" element={<StudentJobs />} />
                  </Routes>
                </div>
              </ProtectedRoute>
            }
          />

          <Route
            path="/trainer/*"
            element={
              <ProtectedRoute>
                <Navbar />
                <div className="container">
                  <Routes>
                    <Route path="/" element={<TrainerDashboard />} />
                    <Route path="/assignments" element={<TrainerAssignments />} />
                    <Route path="/evaluate" element={<TrainerEvaluate />} />
                  </Routes>
                </div>
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/*"
            element={
              <ProtectedRoute>
                <Navbar />
                <div className="container">
                  <Routes>
                    <Route path="/" element={<AdminDashboard />} />
                    <Route path="/users" element={<AdminUsers />} />
                    <Route path="/courses" element={<AdminCourses />} />
                    <Route path="/jobs" element={<AdminJobs />} />
                  </Routes>
                </div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
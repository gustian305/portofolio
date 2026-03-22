import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// pages
import Portfolio from "./pages/Portfolio";
import Login from "./pages/Login";
import Dashboard from "./pages/dashboard/Dashboard";

// auth
import ProtectedRoute from "./routes/ProtectedRoute";
import { useAuthStore } from "./stores/useAuthStore";
import Projects from "./pages/dashboard/Project";
import Skills from "./pages/dashboard/Skill";
import Experiences from "./pages/dashboard/Experience";
import Profile from "./pages/dashboard/Profile";
import Messages from "./pages/dashboard/Message";

function App() {
  const { fetchUser } = useAuthStore();

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Portfolio />} />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />

        {/* PROTECTED */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/projects"
          element={
            <ProtectedRoute>
              <Projects />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/skills"
          element={
            <ProtectedRoute>
              <Skills />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/experiences"
          element={
            <ProtectedRoute>
              <Experiences />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/messages"
          element={
            <ProtectedRoute>
              <Messages />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

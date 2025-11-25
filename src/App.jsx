import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import TaskDashboard from "./pages/TaskDashboard.jsx";

// ProtectedRoute component to guard routes requiring login
const ProtectedRoute = ({ children }) => {
  const isLoggedIn = sessionStorage.getItem("loggedIn");
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public login route */}
        <Route path="/login" element={<Login />} />

        {/* Protected dashboard route */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <TaskDashboard />
            </ProtectedRoute>
          }
        />

        {/* Redirect all other paths according to login state */}
        <Route
          path="*"
          element={
            sessionStorage.getItem("loggedIn") ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
}

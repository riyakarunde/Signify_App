import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  // Get logged-in user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  // ❌ If user is not logged in, redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ❌ If user role does not match required role, redirect to login
  if (user.role !== role) {
    return <Navigate to="/login" replace />;
  }

  // ✅ If everything is fine, render the child component (dashboard)
  return children;
}

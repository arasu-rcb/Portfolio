import React from "react";
import { Navigate } from "react-router-dom";
import { isTokenValid, clearAdminSession } from "../utils/api";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("adminToken");

  if (!isTokenValid(token)) {
    clearAdminSession();
    return <Navigate to="/admin" replace />;
  }

  return children;
};

export default ProtectedRoute;

// src/components/layout/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { user, token } = useAuth();

  const isAuthenticated = user !== null && token !== null;

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return children;
}

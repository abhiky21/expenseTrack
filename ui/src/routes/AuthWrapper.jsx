import { Navigate, Outlet } from "react-router-dom";

export default function AuthWrapper() {
  const isAuthenticated = false;

  return !isAuthenticated ? <Outlet /> : <Navigate to="home" replace />;
}

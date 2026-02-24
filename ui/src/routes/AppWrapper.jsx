import { Navigate } from "react-router-dom";
import AppLayout from "../layout/AppLayout";

export default function AppWrapper() {
  const isAuthenticated = true;
  return isAuthenticated ? <AppLayout /> : <Navigate to="/" replace />;
}

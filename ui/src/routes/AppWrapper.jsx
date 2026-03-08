import { Navigate } from "react-router-dom";
import AppLayout from "../layout/AppLayout";
import { useAuthStore } from "../store/auth.store";

export default function AppWrapper() {
  const token = useAuthStore((s) => s.token);
  console.log(token);
  const isAuthenticated = Boolean(token);
  return isAuthenticated ? <AppLayout /> : <Navigate to="/" replace />;
}

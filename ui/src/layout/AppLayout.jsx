import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <div className="bg-gradient-to-br from-indigo-50 to-gray-50 min-h-screen">
      <Outlet />
    </div>
  );
}

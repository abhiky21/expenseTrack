import { BrowserRouter, Route, Routes } from "react-router-dom";
import NotFound from "../pages/NotFound";
import AuthWrapper from "./AuthWrapper";
import Login from "../pages/Login";
import AppWrapper from "./AppWrapper";
import Home from "../pages/Home";
import Services from "../pages/Services";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route element={<AuthWrapper />}>
          <Route index element={<Login />} />
          <Route path="/login" element={<Login />} />
        </Route>

        {/* App Routes */}
        <Route element={<AppWrapper />}>
          <Route path="/home" element={<Home />} />
          <Route path="/serv" element={<Services />} />
        </Route>

        {/* Catch All */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

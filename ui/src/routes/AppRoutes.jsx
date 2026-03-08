import { BrowserRouter, Route, Routes } from "react-router-dom";
import NotFound from "../pages/NotFound";
import AuthWrapper from "./AuthWrapper";
import Login from "../pages/Login";
import AppWrapper from "./AppWrapper";
import Home from "../pages/Home";
import Features from "../pages/Features";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route element={<AuthWrapper />}>
          <Route index element={<Login />} />
        </Route>

        {/* App Routes */}
        <Route element={<AppWrapper />}>
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/serv" element={<Features />} />
        </Route>

        {/* Catch All */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

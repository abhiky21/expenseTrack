import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import NotFound from "../pages/NotFound";
import AuthWrapper from "./AuthWrapper";
import Login from "../pages/Login";
import AppWrapper from "./AppWrapper";
import Home from "../pages/Home";
import Features from "../pages/Features";
import Transactions from "../pages/Transactions";
import Accounts from "../pages/Accounts";
import Options from "../pages/Options";
import Profile from "../pages/profile";
import SignUp from "../pages/signup";

function ModalRoutes() {
  const location = useLocation();
  const background = location.state && location.state.background;

  return (
    <>
      <Routes location={background || location}>
        {/* Auth Routes */}
        <Route element={<AuthWrapper />}>
          <Route index element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
        </Route>

        {/* App Routes */}
        <Route element={<AppWrapper />}>
          <Route path="/home" element={<Home />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/options" element={<Options />} />
          <Route path="/serv" element={<Features />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Catch All */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      {/* Render the modal route on top of the background when we have one */}
      {background && (
        <Routes>
          <Route path="/options" element={<Options />} />
        </Routes>
      )}
    </>
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <ModalRoutes />
    </BrowserRouter>
  );
}

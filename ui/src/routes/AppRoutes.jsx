import { BrowserRouter, Route, Routes } from "react-router-dom";
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Catch All */}
        <Route path="/" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

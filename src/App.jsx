import React, { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { Routes, Route, useLocation } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import Navbar from "./components/Navbar";
import AdminDashboard from "./pages/AdminDashboard";
import RecruiterDashboard from "./pages/RecruterDashboard";
import JobSeekerRegister from "./pages/JobSeekerRegister"
import RecruiterRegister from "./pages/RecruiterRegister"
import useAuthStore from "./stores/useAuthStore";

function App() {

  const { checkAuth, user, loadingAuth } = useAuthStore();

  useEffect(() => {
    checkAuth()
  }, []);

  if (!user && loadingAuth) {
    return (
      <div className="flex items-center justify-center animate-pulse">
        LOading ...
      </div>
    )
  }
  const location = useLocation();

  // Hide navbar on these routes
  const hideNavbarRoutes = ["/admin"];
  const shouldShowNavbar = !hideNavbarRoutes.includes(location.pathname);

  return (
    <div>
      {/* {shouldShowNavbar && <Navbar />} */}

      <Routes>
        <Route path="/register" element={!user ? <RecruiterRegister /> : <RecruiterDashboard />} />
        <Route path="/login" element={!user ? <LoginPage /> : <RecruiterDashboard />} />
        <Route path="/" element={<JobSeekerRegister />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/recruiter" element={user ? <RecruiterDashboard /> : <LoginPage />} />
      </Routes>

      <Toaster />
    </div>
  );
}

export default App;

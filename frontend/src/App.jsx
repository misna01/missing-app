import { Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";
import Home from "./pages/Home";
import Register from "./pages/Register";
import VerifyOTP from "./pages/VerifyOTP";
import Login from "./auth/Login";
import ForgotPassword from "./auth/ForgotPassword";
import VerifyOTPPage from "./auth/VerifyOTPPage";
import ResetPassword from "./auth/ResetPassword";

import Cases from "./pages/Cases";
import CaseDetails from "./pages/CaseDetails";
import ReportMissing from "./pages/ReportMissing";

import Dashboard from "./pages/admin/Dashboard";
import ManageReports from "./pages/admin/ManageReports";
import AdminReportDetails from "./pages/admin/AdminReportDetails";
import ManageUsers from "./pages/admin/ManageUsers";
import Analytics from "./pages/admin/Analytics";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>

        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verifyOtp" element={<VerifyOTP />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-Otp" element={<VerifyOTPPage />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route path="/cases" element={<Cases />} />
        <Route path="/cases/:id" element={<CaseDetails />} />
        <Route path="/report" element={<ReportMissing />} />

        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/reports" element={<ManageReports />} />
        <Route path="/admin/report/:id" element={<AdminReportDetails />} />
        <Route path="/admin/users" element={<ManageUsers />} />
        <Route path="/admin/analytics" element={<Analytics />} />

      </Route>
    </Routes>
  );
}

export default App;
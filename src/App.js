import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import StudentProfile from "./pages/student/StudentProfile";
import BrowseJobs from "./pages/student/BrowseJobs";
import MyApplications from "./pages/student/MyApplications";

import PostJob from "./pages/company/PostJob";
import MyJobs from "./pages/company/MyJobs";
import ViewApplicants from "./pages/company/ViewApplicants";
import CompanyProfile from "./pages/company/CompanyProfile";

import AdminDashboard from "./pages/admin/AdminDashboard";
import PendingCompanies from "./pages/admin/PendingCompanies";
import PendingJobs from "./pages/admin/PendingJobs";
import AllStudents from "./pages/admin/AllStudents";
import AdminViewApplicants from "./pages/admin/AdminViewApplicants";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Student routes */}
            <Route
              path="/student/profile"
              element={
                <PrivateRoute allowedRoles={["student"]}>
                  <StudentProfile />
                </PrivateRoute>
              }
            />
            <Route
              path="/student/jobs"
              element={
                <PrivateRoute allowedRoles={["student"]}>
                  <BrowseJobs />
                </PrivateRoute>
              }
            />
            <Route
              path="/student/applications"
              element={
                <PrivateRoute allowedRoles={["student"]}>
                  <MyApplications />
                </PrivateRoute>
              }
            />

            {/* Company routes */}
            <Route
              path="/company/post-job"
              element={
                <PrivateRoute allowedRoles={["company"]}>
                  <PostJob />
                </PrivateRoute>
              }
            />
            <Route
              path="/company/jobs"
              element={
                <PrivateRoute allowedRoles={["company"]}>
                  <MyJobs />
                </PrivateRoute>
              }
            />
            <Route
              path="/company/jobs/:jobId/applicants"
              element={
                <PrivateRoute allowedRoles={["company"]}>
                  <ViewApplicants />
                </PrivateRoute>
              }
            />
            <Route
              path="/company/profile"
              element={
                <PrivateRoute allowedRoles={["company"]}>
                  <CompanyProfile />
                </PrivateRoute>
              }
            />

            {/* Admin routes */}
            <Route
              path="/admin"
              element={
                <PrivateRoute allowedRoles={["admin"]}>
                  <AdminDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/companies"
              element={
                <PrivateRoute allowedRoles={["admin"]}>
                  <PendingCompanies />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/jobs"
              element={
                <PrivateRoute allowedRoles={["admin"]}>
                  <PendingJobs />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/jobs/:jobId/applicants"
              element={
                <PrivateRoute allowedRoles={["admin"]}>
                  <AdminViewApplicants />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/students"
              element={
                <PrivateRoute allowedRoles={["admin"]}>
                  <AllStudents />
                </PrivateRoute>
              }
            />

            <Route path="*" element={<Home />} />
          </Routes>

          <footer className="app-footer">CampusHire — Centralized Campus Placement Platform</footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

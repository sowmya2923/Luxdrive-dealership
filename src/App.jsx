import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import UserRegister from "./components/UserRegister";
import ContactUs from "./components/ContactUs";
import LoginUser from "./components/LoginUser";
import Support from "./components/Support.jsx";
import LoginAdmin from "./components/LoginAdmin.jsx";
import Addcars from "./components/Addcars.jsx";
import Dashboard from "./components/Dashboard.jsx";
import BuyerDashboard from "./components/BuyerDashboard.jsx";
import DealerDashboard from "./components/DealerDashboard.jsx";
import Deletecars from "./components/Deletecars.jsx";
import ViewDetails from "./components/ViewDetails.jsx";
import Editcars from "./components/Editcars.jsx";
import CurrentStocks from "./components/CurrentStocks.jsx";
import RequestsStatus from "./components/RequestsStatus.jsx";
import ModelsPage from "./components/ModelsPage.jsx";
import Bookings from "./components/Bookings.jsx";
import PurchaseHistory from "./components/BookingHistory.jsx";
import Login from "./components/Login.jsx";
import SalesEnquiries from "./components/SalesEnquiries.jsx";
import Enquiries from "./components/Enquiries.jsx";
import Notifications from "./components/Notifications.jsx";

export default function App() {

  const [role, setRole] = useState(localStorage.getItem("role") || null);

  useEffect(() => {
    // Synchronize storage if the role changes in memory
    if (role) {
      localStorage.setItem("role", role);
    } else {
      localStorage.removeItem("role");
    }
  }, [role]);

  return (
    <Router>
      <Navbar role={role} />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* Dashboards with Protected Routing */}
        <Route 
          path="/dashboard" 
          element={role === "admin" ? <Dashboard /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/buyer-dashboard" 
          element={role === "buyer" ? <BuyerDashboard /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/dealer-dashboard" 
          element={role === "dealer" ? <DealerDashboard /> : <Navigate to="/login" />} 
        />

        <Route path="/register-user" element={<UserRegister setRole={setRole} />} />
        <Route path="/support" element={<Support />} />

        <Route path="/addcars" element={<Addcars />} />
        <Route path="/details/:id" element={<ViewDetails />} />
        <Route path="/edit/:id" element={<Editcars />} />
        <Route path="/deletecars" element={<Deletecars />} />

        <Route path="/enquiries" element={<Enquiries />} />

        <Route path="/BookingHistory" element={<PurchaseHistory />} />
        <Route path="/currentstock" element={<CurrentStocks />} />
        <Route path="/sales-enquiries" element={<SalesEnquiries role={role} />} />

        <Route path="/models/:brand" element={<ModelsPage />} />
        <Route path="/requests-status" element={<RequestsStatus />} />

        <Route path="/bookings" element={<Bookings />} />

        <Route path="/contact" element={<ContactUs />} />
        <Route path="/notifications" element={<Notifications role={role} />} />

        <Route path="/login" element={<Login />} />
        <Route path="/login-admin" element={<LoginAdmin setRole={setRole} />} />
        <Route path="/login-user" element={<LoginUser setRole={setRole} />} />

        <Route path="*" element={<h2 className="text-center mt-5">404 - Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

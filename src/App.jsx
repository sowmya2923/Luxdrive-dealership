import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import UserRegister from "./components/UserRegister";
import ContactUs from "./components/ContactUs";
import LoginUser from "./components/LoginUser";
import Support from "./components/Support.jsx";
import LoginAdmin from "./components/LoginAdmin.jsx";
import Addcars from "./components/Addcars.jsx";
import Dashboard from "./components/Dashboard.jsx";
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

export default function App() {

  const [role, setRole] = useState(null);

  return (
    <Router>
      <Navbar role={role} />

      <Routes>
        <Route path="/" element={<Home />} />


        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/register-user" element={<UserRegister setRole={() => setRole("user")} />} />
        <Route path="/support" element={<Support />} />

        <Route path="/addcars" element={<Addcars />} />
        <Route path="/details/:id" element={<ViewDetails />} />
        <Route path="/edit/:id" element={<Editcars />} />
        <Route path="/deletecars" element={<Deletecars />} />

         <Route path="/enquiries" element={<Enquiries />} />

        {/* 🔥 Current Stock Route */}
        <Route path="/BookingHistory" element={<PurchaseHistory />} />
        <Route path="/currentstock" element={<CurrentStocks />} />
        <Route path="/sales-enquiries" element={<SalesEnquiries role={role} />} />


        <Route path="/models/:brand" element={<ModelsPage />} />
        <Route path="/requests-status" element={<RequestsStatus />} />

        <Route path="/bookings" element={<Bookings />} />

        <Route path="/contact" element={<ContactUs />} />

        <Route path="/login" element={<Login />} />
        <Route path="/login-admin" element={<LoginAdmin setRole={setRole} />} />
        <Route path="/login-user" element={<LoginUser setRole={setRole} />} />

        <Route path="*" element={<h2 className="text-center mt-5">404 - Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

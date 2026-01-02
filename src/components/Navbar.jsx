// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";

export default function Navbar({ role }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        navigate("/");
        window.location.reload();
      })
      .catch(err => console.log(err));
  };

  return (
    <nav className="navbar navbar-expand-lg bg-dark px-4">

      <Link className="navbar-brand text-white d-flex align-items-center" to="/">
        <img src="https://www.pngmart.com/files/22/Car-Logo-PNG-HD-Isolated.png" alt="logo" width="60" className="me-2" />
        <span style={{ fontWeight: "900", fontSize: "22px", letterSpacing: "1px" }}>LUXDRIVE</span>
      </Link>

      <button className="navbar-toggler text-white" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse justify-content-end" id="navMenu">

        {/* ---- GUEST (HOME PAGE) ---- */}
        {!role && (
          <>
            <Link className="btn text-white mx-2" to="/register-user">Register</Link>
            <button className="btn text-white">
              <Link className="text-white text-decoration-none" to="/login">Login</Link>
            </button>

            <Link className="btn text-white mx-2" to="/support">Support</Link>
          </>
        )}

        {/* ---- ADMIN ---- */}
        {role === "admin" && (
          <>
            <Link className="nav-link text-white mx-3" to="/requests-status">Requests Status</Link>
            <Link className="nav-link text-white mx-3" to="/addcars">Add Car</Link>
            <Link className="nav-link text-white mx-3" to="/currentstock">Current Stock</Link>
            <li><Link className="nav-link text-white mx-3" to="/sales-enquiries">Sales Enquiries</Link></li>

            <button
              className="btn btn-danger mx-2 fw-semibold"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}

        {/* ---- USER ---- */}
        {role === "user" && (
          <>
            <div className="dropdown mx-3">
              <button className="btn text-white dropdown-toggle" data-bs-toggle="dropdown">Models</button>


              <ul className="dropdown-menu">
                <li><Link className="dropdown-item" to="/models/Audi">Audi</Link></li>
                <li><Link className="dropdown-item" to="/models/BMW">BMW</Link></li>
                <li><Link className="dropdown-item" to="/models/Mercedes">Mercedes</Link></li>
                <li><Link className="dropdown-item" to="/models/Porsche">Porsche</Link></li>
                <li><Link className="dropdown-item" to="/models/Lamborghini">Lamborghini</Link></li>
                <li><Link className="dropdown-item" to="/models/Lamborghini">Ferrari</Link></li>
                <li><Link className="dropdown-item" to="/models/Lamborghini">Rolls-Royce</Link></li>
                <li><Link className="dropdown-item" to="/models/Lamborghini">Land Rover</Link></li>
                <li><Link className="dropdown-item" to="/models/Lamborghini">BMW M4</Link></li>
              </ul>
            </div>

            <li><Link className="nav-link text-white mx-3" to="/sales-enquiries">Enquiries</Link></li>

            <Link className="nav-link text-white mx-3" to="/booking-history">BookingHistory</Link>

            <button
              className="btn btn-danger mx-2 fw-semibold"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}

      </div>
    </nav>
  );
}

// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";

export default function Navbar({ role }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        localStorage.clear();
        window.location.href = "/";
      })
      .catch(err => console.log(err));
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg px-4 luxnav">

        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img src="https://www.pngmart.com/files/22/Car-Logo-PNG-HD-Isolated.png" alt="logo" width="50" className="me-2" />
          <span className="brand-text">LUXDRIVE</span>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-label="Toggle navigation">
          <i className="fas fa-bars" style={{ color: "#c5a059", fontSize: "1.3rem" }}></i>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navMenu">

          {/* ---- GUEST (HOME PAGE) ---- */}
          {!role && (
            <>
              <Link className="nav-link nav-item-lux mx-2" to="/register-user">
                <i className="fas fa-user-plus me-1"></i>Register
              </Link>
              <Link className="nav-link nav-item-lux mx-2" to="/login">
                <i className="fas fa-sign-in-alt me-1"></i>Login
              </Link>
              <Link className="nav-link nav-item-lux mx-2" to="/support">
                <i className="fas fa-life-ring me-1"></i>Support
              </Link>
            </>
          )}

          {/* ---- ADMIN ---- */}
          {role === "admin" && (
            <>
              <Link className="nav-link nav-item-lux mx-2" to="/dashboard">
                <i className="fas fa-th-large me-1"></i>Dashboard
              </Link>
              <Link className="nav-link nav-item-lux mx-2" to="/requests-status">
                <i className="fas fa-clipboard-list me-1"></i>Orders
              </Link>
              <Link className="nav-link nav-item-lux mx-2" to="/addcars">
                <i className="fas fa-plus-circle me-1"></i>Add Car
              </Link>
              <Link className="nav-link nav-item-lux mx-2" to="/currentstock">
                <i className="fas fa-warehouse me-1"></i>Inventory
              </Link>
              <Link className="nav-link nav-item-lux mx-2" to="/sales-enquiries">
                <i className="fas fa-comment-dots me-1"></i>Enquiries
              </Link>
              <Link className="nav-link nav-item-notif mx-2" to="/notifications">
                <i className="fas fa-bell me-1"></i>Notifications
              </Link>

              <button
                className="btn btn-logout ms-2"
                onClick={handleLogout}
              >
                <i className="fas fa-sign-out-alt me-1"></i>Logout
              </button>
            </>
          )}

          {/* ---- DEALER ---- */}
          {role === "dealer" && (
            <>
              <Link className="nav-link nav-item-lux mx-2" to="/dealer-dashboard">
                <i className="fas fa-chart-line me-1"></i>Panel
              </Link>
              <Link className="nav-link nav-item-lux mx-2" to="/addcars">
                <i className="fas fa-plus-circle me-1"></i>Add Car
              </Link>
              <Link className="nav-link nav-item-lux mx-2" to="/currentstock">
                <i className="fas fa-warehouse me-1"></i>Stock
              </Link>
              <Link className="nav-link nav-item-lux mx-2" to="/sales-enquiries">
                <i className="fas fa-comments me-1"></i>Enquiries
              </Link>
              <Link className="nav-link nav-item-notif mx-2" to="/notifications">
                <i className="fas fa-bell me-1"></i>Alerts
              </Link>

              <button
                className="btn btn-logout ms-2"
                onClick={handleLogout}
              >
                <i className="fas fa-sign-out-alt me-1"></i>Logout
              </button>
            </>
          )}

          {/* ---- BUYER ---- */}
          {role === "buyer" && (
            <>
              <Link className="nav-link nav-item-lux mx-2" to="/buyer-dashboard">
                <i className="fas fa-user-circle me-1"></i>Dashboard
              </Link>
              
              <div className="dropdown mx-2">
                <button className="btn nav-item-lux dropdown-toggle" data-bs-toggle="dropdown">
                  <i className="fas fa-car me-1"></i>Models
                </button>
                <ul className="dropdown-menu dropdown-menu-dark">
                  <li><Link className="dropdown-item" to="/models/Audi">Audi</Link></li>
                  <li><Link className="dropdown-item" to="/models/BMW">BMW</Link></li>
                  <li><Link className="dropdown-item" to="/models/Mercedes">Mercedes</Link></li>
                  <li><Link className="dropdown-item" to="/models/Porsche">Porsche</Link></li>
                  <li><Link className="dropdown-item" to="/models/Lamborghini">Lamborghini</Link></li>
                  <li><Link className="dropdown-item" to="/models/Ferrari">Ferrari</Link></li>
                  <li><Link className="dropdown-item" to="/models/Rolls-Royce">Rolls-Royce</Link></li>
                  <li><Link className="dropdown-item" to="/models/Land Rover">Land Rover</Link></li>
                </ul>
              </div>

              <Link className="nav-link nav-item-lux mx-2" to="/sales-enquiries">
                <i className="fas fa-question-circle me-1"></i>My Queries
              </Link>
              <Link className="nav-link nav-item-notif mx-2" to="/notifications">
                <i className="fas fa-bell me-1"></i>Notifications
              </Link>
              <Link className="nav-link nav-item-lux mx-2" to="/BookingHistory">
                <i className="fas fa-history me-1"></i>Order History
              </Link>

              <button
                className="btn btn-logout ms-2"
                onClick={handleLogout}
              >
                <i className="fas fa-sign-out-alt me-1"></i>Logout
              </button>
            </>
          )}

        </div>
      </nav>

      <style>{`
        .luxnav {
          background: rgba(10, 10, 10, 0.95) !important;
          backdrop-filter: blur(12px);
          border-bottom: 1px solid #1e1e1e;
          padding-top: 12px;
          padding-bottom: 12px;
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        .brand-text {
          font-weight: 900;
          font-size: 22px;
          letter-spacing: 2px;
          background: linear-gradient(90deg, #c5a059, #e8c97a);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .nav-item-lux {
          color: #ccc !important;
          font-weight: 500;
          font-size: 0.88rem;
          transition: color 0.3s ease;
          text-decoration: none;
        }
        .nav-item-lux:hover {
          color: #c5a059 !important;
        }
        .nav-item-notif {
          color: #c5a059 !important;
          font-weight: 700;
          font-size: 0.88rem;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .nav-item-notif:hover {
          color: #e8c97a !important;
        }
        .btn-logout {
          background: transparent;
          border: 1.5px solid #dc3545;
          color: #dc3545;
          font-weight: 600;
          font-size: 0.85rem;
          border-radius: 8px;
          padding: 6px 18px;
          transition: all 0.3s ease;
        }
        .btn-logout:hover {
          background: #dc3545;
          color: white;
        }
        .navbar-toggler {
          border: 1px solid #c5a059;
          padding: 6px 10px;
        }
        .navbar-toggler:focus {
          box-shadow: 0 0 8px rgba(197,160,89,0.3);
        }

        @media (max-width: 991px) {
          .luxnav .navbar-collapse {
            padding-top: 15px;
          }
          .nav-item-lux, .nav-item-notif {
            padding: 8px 0 !important;
          }
        }
      `}</style>
    </>
  );
}

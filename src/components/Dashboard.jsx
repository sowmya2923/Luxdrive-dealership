// src/components/Dashboard.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { db } from "../config/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function Dashboard() {
  const [stats, setStats] = useState({ cars: 0, users: 0, requests: 0, enquiries: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const cars = await getDocs(collection(db, "cars"));
      const users = await getDocs(collection(db, "users"));
      const requests = await getDocs(collection(db, "carRequests"));
      const enquiries = await getDocs(collection(db, "enquiries"));

      setStats({
        cars: cars.docs.length,
        users: users.docs.length,
        requests: requests.docs.length,
        enquiries: enquiries.docs.length
      });
    };
    fetchStats();
  }, []);

  return (
    <div className="admin-dashboard py-5">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-5">
          <div>
            <h2 className="fw-bold mb-1">Administrative Control Panel</h2>
            <p className="text-muted mb-0">System overview and management tools for LuxDrive Dealership.</p>
          </div>
          <div className="badge bg-dark p-2 px-3 border border-warning text-warning">
            <i className="fas fa-shield-alt me-2"></i>Admin Mode
          </div>
        </div>

        {/* Stats Grid */}
        <div className="row g-4 mb-5">
          <div className="col-md-3">
            <div className="admin-stat-card p-4 rounded bg-white shadow-sm border-bottom border-primary border-4">
              <h6 className="text-muted small text-uppercase fw-bold">Total Inventory</h6>
              <div className="d-flex justify-content-between align-items-end">
                <h2 className="fw-bold mb-0">{stats.cars}</h2>
                <i className="fas fa-car fa-2x text-light"></i>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="admin-stat-card p-4 rounded bg-white shadow-sm border-bottom border-success border-4">
              <h6 className="text-muted small text-uppercase fw-bold">Active Users</h6>
              <div className="d-flex justify-content-between align-items-end">
                <h2 className="fw-bold mb-0">{stats.users}</h2>
                <i className="fas fa-users fa-2x text-light"></i>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="admin-stat-card p-4 rounded bg-white shadow-sm border-bottom border-warning border-4">
              <h6 className="text-muted small text-uppercase fw-bold">Sales Requests</h6>
              <div className="d-flex justify-content-between align-items-end">
                <h2 className="fw-bold mb-0">{stats.requests}</h2>
                <i className="fas fa-shopping-cart fa-2x text-light"></i>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="admin-stat-card p-4 rounded bg-white shadow-sm border-bottom border-danger border-4">
              <h6 className="text-muted small text-uppercase fw-bold">Total Enquiries</h6>
              <div className="d-flex justify-content-between align-items-end">
                <h2 className="fw-bold mb-0">{stats.enquiries}</h2>
                <i className="fas fa-comments fa-2x text-light"></i>
              </div>
            </div>
          </div>
        </div>

        <h5 className="fw-bold mb-4">Management Modules</h5>
        <div className="row g-4">
          <div className="col-md-4">
            <Link to="/addcars" className="module-link">
              <div className="module-card p-4 rounded bg-white shadow-sm text-center h-100">
                <div className="module-icon mb-3 bg-primary-light text-primary">
                  <i className="fas fa-plus-circle"></i>
                </div>
                <h5 className="fw-bold">Inventory Control</h5>
                <p className="text-muted small">Add, edit, or remove luxury vehicles from the digital showroom.</p>
              </div>
            </Link>
          </div>
          <div className="col-md-4">
            <Link to="/requests-status" className="module-link">
              <div className="module-card p-4 rounded bg-white shadow-sm text-center h-100">
                <div className="module-icon mb-3 bg-warning-light text-warning">
                  <i className="fas fa-clipboard-list"></i>
                </div>
                <h5 className="fw-bold">Order Verification</h5>
                <p className="text-muted small">Review and approve customer purchase requests and delivery schedules.</p>
              </div>
            </Link>
          </div>
          <div className="col-md-4">
            <Link to="/sales-enquiries" className="module-link">
              <div className="module-card p-4 rounded bg-white shadow-sm text-center h-100">
                <div className="module-icon mb-3 bg-danger-light text-danger">
                  <i className="fas fa-headset"></i>
                </div>
                <h5 className="fw-bold">Client Relations</h5>
                <p className="text-muted small">Respond to customer enquiries and manage communication threads.</p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .admin-dashboard {
          background: #f8fafc;
          min-height: 90vh;
        }
        .admin-stat-card {
          transition: all 0.3s ease;
        }
        .admin-stat-card:hover { transform: translateY(-5px); }
        .admin-stat-card i.text-light { color: #f1f5f9 !important; }
        
        .module-link { text-decoration: none; color: inherit; }
        .module-card {
          transition: all 0.3s ease;
          border: 1px solid transparent;
        }
        .module-card:hover {
          transform: translateY(-5px);
          border-color: #cbd5e1;
          box-shadow: 0 10px 25px rgba(0,0,0,0.05) !important;
        }
        .module-icon {
          width: 60px;
          height: 60px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          margin: 0 auto;
        }
        .bg-primary-light { background: #eff6ff; }
        .bg-warning-light { background: #fffbeb; }
        .bg-danger-light { background: #fef2f2; }
      `}</style>
    </div>
  );
}

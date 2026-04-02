import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { db } from "../config/firebase";
import { collection, query, where, getDocs, limit } from "firebase/firestore";

export default function BuyerDashboard() {
  const [stats, setStats] = useState({ total: 0, accepted: 0, pending: 0 });
  const [recentHistory, setRecentHistory] = useState([]);
  const username = localStorage.getItem("username") || "Valued Client";
  const userEmail = localStorage.getItem("useremail");

  useEffect(() => {
    if (!userEmail) return;

    const fetchStats = async () => {
      const q = query(collection(db, "carRequests"), where("userEmail", "==", userEmail));
      const snap = await getDocs(q);
      const all = snap.docs.map(d => d.data());
      
      setStats({
        total: all.length,
        accepted: all.filter(r => r.status === "accepted").length,
        pending: all.filter(r => r.status === "pending").length
      });

      setRecentHistory(all.slice(0, 3)); // Just show last 3
    };

    fetchStats();
  }, [userEmail]);

  return (
    <div className="dashboard-wrapper">
      <div className="container py-5">
        
        {/* Welcome Section */}
        <div className="welcome-card p-4 rounded mb-5 shadow-sm">
          <div className="row align-items-center">
            <div className="col-md-8">
              <h2 className="fw-bold mb-1">Welcome back, {username}! 👋</h2>
              <p className="text-muted mb-0">Your luxury journey continues here. Manage your requests and bookings below.</p>
            </div>
            <div className="col-md-4 text-md-end mt-3 mt-md-0">
              <Link to="/" className="btn btn-lux-primary px-4">Browse Showroom</Link>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div className="stat-card p-4 rounded shadow-sm text-center">
              <div className="icon-circle mb-3"><i className="fas fa-file-invoice"></i></div>
              <h3 className="fw-bold mb-0">{stats.total}</h3>
              <p className="text-muted small text-uppercase mb-0">Total Requests</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="stat-card p-4 rounded shadow-sm text-center">
              <div className="icon-circle mb-3 bg-success-light text-success"><i className="fas fa-check-circle"></i></div>
              <h3 className="fw-bold mb-0">{stats.accepted}</h3>
              <p className="text-muted small text-uppercase mb-0">Confirmed Bookings</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="stat-card p-4 rounded shadow-sm text-center">
              <div className="icon-circle mb-3 bg-warning-light text-warning"><i className="fas fa-clock"></i></div>
              <h3 className="fw-bold mb-0">{stats.pending}</h3>
              <p className="text-muted small text-uppercase mb-0">Pending Approval</p>
            </div>
          </div>
        </div>

        {/* Quick Actions & Recent History */}
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="stat-card p-4 rounded shadow-sm h-100">
              <h5 className="fw-bold mb-4">Quick Actions</h5>
              <div className="d-grid gap-3">
                <Link to="/BookingHistory" className="btn btn-outline-dark text-start p-3">
                  <i className="fas fa-history me-3"></i>View Booking History
                </Link>
                <Link to="/sales-enquiries" className="btn btn-outline-dark text-start p-3">
                  <i className="fas fa-comment-dots me-3"></i>My Enquiries
                </Link>
                <Link to="/notifications" className="btn btn-outline-dark text-start p-3">
                  <i className="fas fa-bell me-3"></i>Notifications
                </Link>
              </div>
            </div>
          </div>
          
          <div className="col-lg-8">
            <div className="stat-card p-4 rounded shadow-sm h-100">
              <h5 className="fw-bold mb-4">Recent Requests</h5>
              {recentHistory.length === 0 ? (
                <div className="text-center py-5">
                  <p className="text-muted">No recent requests found.</p>
                  <Link to="/" className="btn btn-link text-success">Go to Showroom</Link>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead className="small text-uppercase text-muted">
                      <tr>
                        <th>Car</th>
                        <th>Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentHistory.map((item, idx) => (
                        <tr key={idx}>
                          <td><span className="fw-semibold">{item.carName}</span></td>
                          <td className="small">{item.date}</td>
                          <td>
                            <span className={`badge ${item.status === "accepted" ? "bg-success" : "bg-warning text-dark"}`}>
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-wrapper {
          min-height: 100vh;
          background: #f8fafc;
        }
        .welcome-card {
          background: white;
          border-left: 5px solid #064e3b;
        }
        .stat-card {
          background: white;
          border: 1px solid rgba(0,0,0,0.05);
          transition: all 0.3s ease;
        }
        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.05) !important;
        }
        .icon-circle {
          width: 50px;
          height: 50px;
          background: #f1f5f9;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          font-size: 1.2rem;
          color: #064e3b;
        }
        .bg-success-light { background: #ecfdf5 !important; }
        .bg-warning-light { background: #fffbeb !important; }
        .btn-lux-primary {
          background: #064e3b;
          color: white;
          font-weight: 600;
          border-radius: 8px;
        }
        .btn-lux-primary:hover {
          background: #043b2c;
          color: white;
        }
      `}</style>
    </div>
  );
}

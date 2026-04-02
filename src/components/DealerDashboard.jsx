import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { db } from "../config/firebase";
import { collection, query, where, getDocs, limit } from "firebase/firestore";

export default function DealerDashboard() {
  const [stats, setStats] = useState({ totalCars: 0, enquiries: 0, sales: 0 });
  const [recentCars, setRecentCars] = useState([]);
  const username = localStorage.getItem("username") || "Dealer Partner";
  const userEmail = localStorage.getItem("useremail");

  useEffect(() => {
    if (!userEmail) return;

    const fetchStats = async () => {
      // 1. Fetch cars listed by this dealer
      const carQuery = query(collection(db, "cars"), where("dealerEmail", "==", userEmail));
      const carSnap = await getDocs(carQuery);
      const carList = carSnap.docs.map(d => ({ id: d.id, ...d.data() }));
      
      // 2. Fetch enquiries for this dealer's cars
      const enqQuery = query(collection(db, "enquiries"), where("dealerEmail", "==", userEmail));
      const enqSnap = await getDocs(enqQuery);
      
      setStats({
        totalCars: carList.length,
        enquiries: enqSnap.docs.length,
        sales: 0 // In a real app, track completed transactions
      });

      setRecentCars(carList.slice(0, 3));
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
              <h2 className="fw-bold mb-1">Dealer Panel: {username}</h2>
              <p className="text-muted mb-0">Manage your luxury inventory, monitor enquiries, and grow your sales.</p>
            </div>
            <div className="col-md-4 text-md-end mt-3 mt-md-0">
              <Link to="/addcars" className="btn btn-lux-dark px-4 me-2">Add New car</Link>
              <Link to="/currentstock" className="btn btn-lux-outline px-4">View Stock</Link>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div className="stat-card p-4 rounded shadow-sm text-center">
              <div className="icon-circle mb-3"><i className="fas fa-car"></i></div>
              <h3 className="fw-bold mb-0">{stats.totalCars}</h3>
              <p className="text-muted small text-uppercase mb-0">Cars Listed</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="stat-card p-4 rounded shadow-sm text-center">
              <div className="icon-circle mb-3 bg-info-light text-info"><i className="fas fa-envelope-open-text"></i></div>
              <h3 className="fw-bold mb-0">{stats.enquiries}</h3>
              <p className="text-muted small text-uppercase mb-0">Customer Enquiries</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="stat-card p-4 rounded shadow-sm text-center">
              <div className="icon-circle mb-3 bg-success-light text-success"><i className="fas fa-chart-line"></i></div>
              <h3 className="fw-bold mb-0">{stats.sales}</h3>
              <p className="text-muted small text-uppercase mb-0">Monthly Sales</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="stat-card p-4 rounded shadow-sm h-100">
              <h5 className="fw-bold mb-4">My Recently Added Cars</h5>
              {recentCars.length === 0 ? (
                <div className="text-center py-5">
                  <p className="text-muted">You haven't listed any cars yet.</p>
                  <Link to="/addcars" className="btn btn-link text-success">Add Your First Car</Link>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead className="small text-uppercase text-muted">
                      <tr>
                        <th>Car Name</th>
                        <th>Price</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentCars.map((item, idx) => (
                        <tr key={idx}>
                          <td><span className="fw-semibold">{item.name}</span></td>
                          <td className="small">₹{item.price}</td>
                          <td>
                            <span className="badge bg-success-light text-success border border-success">Active Listing</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div className="col-lg-4">
            <div className="stat-card p-4 rounded shadow-sm h-100">
              <h5 className="fw-bold mb-4">Dealer Tools</h5>
              <div className="d-grid gap-3">
                <Link to="/sales-enquiries" className="btn btn-outline-dark text-start p-3">
                  <i className="fas fa-comments me-3"></i>Manage Enquiries
                </Link>
                <Link to="/currentstock" className="btn btn-outline-dark text-start p-3">
                  <i className="fas fa-warehouse me-3"></i>Inventory Management
                </Link>
                <Link to="/notifications" className="btn btn-outline-dark text-start p-3">
                  <i className="fas fa-bell me-3"></i>Alerts & Notifications
                </Link>
              </div>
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
          background: #064e3b;
          color: white;
          border-left: 5px solid #c5a059;
        }
        .welcome-card h2 { color: #f8fafc; }
        .welcome-card .text-muted { color: #cbd5e1 !important; }
        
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
          width: 55px;
          height: 55px;
          background: #f1f5f9;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          font-size: 1.4rem;
          color: #064e3b;
        }
        .bg-success-light { background: #ecfdf5 !important; }
        .bg-info-light { background: #e0f2fe !important; }
        
        .btn-lux-dark {
          background: #000;
          color: white;
          border: 1px solid #c5a059;
          font-weight: 500;
        }
        .btn-lux-outline {
          background: transparent;
          color: white;
          border: 1px solid rgba(255,255,255,0.3);
          font-weight: 500;
        }
        .btn-lux-outline:hover {
          background: rgba(255,255,255,0.1);
          color: white;
        }
      `}</style>
    </div>
  );
}

// src/components/Support.jsx
import React, { useState } from "react";

export default function Support() {
  const [form, setForm] = useState({
    role: "",
    name: "",
    email: "",
    phone: "",
    issue: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Support request submitted! Our team will contact you soon.");
  };

  return (
    <div className="support-page py-5">
      <div className="container col-md-7 support-card p-4 shadow">

        <h3 className="fw-bold text-center mb-2" style={{ letterSpacing: "1px" }}>
          LuxDrive Support Center
        </h3>

        <p className="text-center text-muted mb-4">
          Choose your role and submit your issue so we can guide you correctly.
        </p>

        {/* USER TYPE SELECTION */}
        <label className="fw-bold">I am a:</label>
        <select
          className="form-control mb-3"
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="">-- Select Your Role --</option>
          <option value="guest">Guest (Not Registered)</option>
          <option value="user">User (Registered)</option>
          <option value="admin">Admin (Dealership Manager)</option>
        </select>

        {/* ROLE GUIDANCE */}
        {form.role === "guest" && (
          <div className="alert alert-info">
            📌 <b>Guest Guidance:</b><br />
            • Explore cars freely<br />
            • Register to request or purchase vehicles
          </div>
        )}

        {form.role === "user" && (
          <div className="alert alert-success">
            👤 <b>User Guidance:</b><br />
            • View Models & Purchase History<br />
            • Raise enquiries for assistance
          </div>
        )}

        {form.role === "admin" && (
          <div className="alert alert-warning">
            🛠 <b>Admin Guidance:</b><br />
            • Manage inventory & requests<br />
            • Mention login or dashboard issues below
          </div>
        )}

        {/* SUPPORT FORM */}
        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            placeholder="Full Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="form-control mb-3"
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            className="form-control mb-3"
            placeholder="Phone Number"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <textarea
            rows="4"
            className="form-control mb-4"
            placeholder="Explain your issue or request..."
            onChange={(e) => setForm({ ...form, issue: e.target.value })}
          ></textarea>

          <button className="btn support-btn w-100">
            Submit Request
          </button>
        </form>
      </div>

      {/* 🔥 HOME PAGE STYLING */}
      <style>{`
        .support-page {
          min-height: 100vh;
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        .support-card {
          background-image: url("https://img.freepik.com/free-vector/elegant-business-background-with-white-lines_1361-3951.jpg");
          background-size: cover;
          background-position: center;
          border-radius: 14px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.35);
        }

        .support-btn {
          background-color: #064e3b;
          color: #fff;
          font-weight: 600;
          border-radius: 10px;
          padding: 10px;
          letter-spacing: 0.5px;
        }

        .support-btn:hover {
          background-color: #043b2c;
        }
      `}</style>
    </div>
  );
}

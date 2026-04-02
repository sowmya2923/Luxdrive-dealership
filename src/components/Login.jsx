import React from "react";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="login-select-container d-flex justify-content-center align-items-center">
      <div className="login-select-card p-4 shadow-lg rounded">

        <h2 className="fw-bold text-center mb-3" style={{letterSpacing:"2px"}}>
          Select Login Type
        </h2>
        <p className="text-center text-muted mb-4">Continue as Dealer or Buyer</p>

        <div className="d-grid gap-3">
          <Link to="/login-admin" className="btn select-btn">Dealer Login</Link>
          <Link to="/login-user" className="btn select-btn">Buyer Login</Link>
        </div>

        <div className="mt-4 pt-3 border-top">
          <p className="text-muted small mb-2">New to LuxDrive?</p>
          <Link to="/register-user" className="btn btn-outline-dark w-100 fw-semibold">
            Create an Account
          </Link>
        </div>

      </div>

      <style>{`
        .login-select-container {
          height: 100vh;
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed;
        }

        .login-select-card {
          max-width: 420px;
          width: 90%;
          background-image: url("https://img.freepik.com/free-vector/elegant-business-background-with-white-lines_1361-3951.jpg");
          background-size: cover;
          background-position: center;
          border-radius: 14px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.35);
          text-align: center;
        }

        .select-btn {
          background-color: #064e3b;
          color: white;
          font-weight: 600;
          padding: 10px;
          border-radius: 10px;
          letter-spacing: .5px;
        }

        .select-btn:hover {
          background-color: #043b2c;
        }
      `}</style>
    </div>
  );
}

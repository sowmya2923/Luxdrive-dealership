import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function LoginAdmin({ setRole }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", passkey: "" });

  const loginAdmin = (e) => {
    e.preventDefault();
    signInWithEmailAndPassword(auth, form.email, form.passkey)
      .then(() => {
        Swal.fire("Admin Logged In!", "", "success");
        setRole("admin");
        navigate("/dashboard");
      })
      .catch(err => Swal.fire("Login Failed", err.message, "error"));
  };

  return (
    <div className="admin-login-container d-flex justify-content-center align-items-center">
      <div className="admin-login-card p-4 rounded shadow-lg">
        <h3 className="text-center fw-bold mb-3" style={{letterSpacing:"1px"}}>Admin Login</h3>

        <form onSubmit={loginAdmin}>
          <input
            className="form-control mb-3"
            placeholder="Email"
            onChange={e => setForm({ ...form, email: e.target.value })}
            required
          />

          <input
            className="form-control mb-3"
            placeholder="Passkey"
            type="password"
            onChange={e => setForm({ ...form, passkey: e.target.value })}
            required
          />

          <button className="btn admin-login-btn w-100">Login</button>
        </form>
      </div>

      {/* 🎨 SAME STYLING AS HOME PAGE */}
      <style>{`
        .admin-login-container {
          height: 100vh;
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed;
        }

        .admin-login-card {
          width: 420px;
          background-image: url("https://img.freepik.com/free-vector/elegant-business-background-with-white-lines_1361-3951.jpg?semt=ais_hybrid&w=740&q=80");
          background-size: cover;
          background-position: center;
          border-radius: 14px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.35);
        }

        .admin-login-btn {
          background-color: #064e3b;
          color: white;
          font-weight: 600;
          border-radius: 10px;
          padding: 10px;
        }

        .admin-login-btn:hover {
          background-color: #043b2c;
        }
      `}</style>
    </div>
  );
}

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
    const cleanEmail = form.email.trim();
    const cleanPasskey = form.passkey.trim();

    signInWithEmailAndPassword(auth, cleanEmail, cleanPasskey)
      .then(() => {
        Swal.fire("Admin Logged In!", "", "success");
        setRole("admin");
        localStorage.setItem("role", "admin");
        localStorage.setItem("useremail", cleanEmail);
        navigate("/dashboard");
      })
      .catch(err => {
        let errorMessage = "Invalid admin credentials. Please try again.";
        if (err.code === "auth/invalid-email" || err.code === "auth/user-not-found" || err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
          errorMessage = "Incorrect email or passkey.";
        }
        Swal.fire("Login Failed", errorMessage, "error");
      });
  };

  return (
    <div className="admin-login-container d-flex justify-content-center align-items-center">
      <div className="admin-login-card p-4 rounded shadow-lg">
        <h3 className="text-center fw-bold mb-3" style={{letterSpacing:"1px"}}>Admin Login</h3>

        <form onSubmit={loginAdmin}>
          <input
            className="form-control mb-3"
            placeholder="Email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            required
          />

          <input
            className="form-control mb-3"
            placeholder="Passkey"
            type="password"
            value={form.passkey}
            onChange={e => setForm({ ...form, passkey: e.target.value })}
            required
          />

          <button className="btn admin-login-btn w-100">Login</button>
        </form>
      </div>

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
          max-width: 420px;
          width: 90%;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          border-radius: 14px;
          border: 1px solid rgba(0,0,0,0.1);
        }

        .admin-login-btn {
          background-color: #064e3b;
          color: white;
          font-weight: 600;
          border-radius: 10px;
          padding: 10px;
          transition: all 0.3s ease;
        }

        .admin-login-btn:hover {
          background-color: #043b2c;
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
}

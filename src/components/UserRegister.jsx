import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";
import { useNavigate } from "react-router-dom";

export default function UserRegister({ setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    await createUserWithEmailAndPassword(auth, email, password);
    setRole("user");
    navigate("/");
  };

  return (
    <div className="register-container d-flex justify-content-center align-items-center">
      <div className="register-card p-4 rounded shadow-lg">
        <h2 className="text-center fw-bold mb-3" style={{letterSpacing:"1px"}}>Create Account</h2>
        <p className="text-center text-muted mb-4">Join LuxDrive & explore premium luxury models</p>

        <form onSubmit={handleRegister}>
          <input
            className="form-control mb-3"
            placeholder="Full Name"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
            required
          />

          <input
            className="form-control mb-3"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <input
            className="form-control mb-3"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="btn register-btn w-100 mt-2">Register</button>
        </form>
      </div>

      {/* 🌟 STYLING (Same theme as Home page) */}
      <style>{`
        .register-container {
          height: 100vh;
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed;
        }

        .register-card {
          width: 420px;
          background-image: url("https://img.freepik.com/free-vector/elegant-business-background-with-white-lines_1361-3951.jpg?semt=ais_hybrid&w=740&q=80");
          background-size: cover;
          background-position: center;
          border-radius: 14px;
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.35);
        }

        .register-btn {
          background-color: #064e3b;
          color: #fff;
          font-weight: 600;
          border-radius: 10px;
          padding: 10px 0;
          letter-spacing: 0.5px;
        }

        .register-btn:hover {
          background-color: #043b2c;
        }
      `}</style>
    </div>
  );
}

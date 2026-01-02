// 📌 src/pages/LoginUser.jsx
import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";
import { useNavigate } from "react-router-dom";

export default function LoginUser({ setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // 🧠 Save previous emails for autofill suggestions
  const saveEmailToHistory = (email) => {
    let history = JSON.parse(localStorage.getItem("loginHistory") || "[]");
    if (!history.includes(email)) {
      history.push(email);
      localStorage.setItem("loginHistory", JSON.stringify(history));
    }
  };

  // 📌 Load suggestions for email input
  const emailSuggestions = JSON.parse(localStorage.getItem("loginHistory") || "[]");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      saveEmailToHistory(email);
      setRole("user");
      navigate("/");
    } catch (err) {
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div className="login-container d-flex justify-content-center align-items-center">
      <div className="login-card shadow-lg p-4 rounded">
        <h2 className="text-center mb-3 fw-bold" style={{letterSpacing:"2px"}}>User Login</h2>
        <p className="text-center text-muted mb-4">Access your premium dashboard</p>

        <form onSubmit={handleLogin}>
          
          {/* 📌 Email with autofill */}
          <input
            type="email"
            className="form-control mb-3"
            placeholder="Enter Email"
            list="emailHistory"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => saveEmailToHistory(email)}
            required
          />
          
          <datalist id="emailHistory">
            {emailSuggestions.map((mail, i) => (
              <option key={i} value={mail} />
            ))}
          </datalist>

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="btn login-btn w-100 mt-2">Login</button>
        </form>
      </div>

      {/* 🎨 Home Page Style Theme */}
      <style>{`
        .login-container {
          height: 100vh;
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        .login-card {
          width: 420px;
          background-image: url("https://img.freepik.com/free-vector/elegant-business-background-with-white-lines_1361-3951.jpg?semt=ais_hybrid&w=740&q=80");
          background-size: cover;
          background-position: center;
          border-radius: 14px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.35);
        }

        .login-btn {
          background-color: #064e3b;
          color: #fff;
          padding: 10px;
          border-radius: 10px;
          font-weight: 600;
          letter-spacing: .5px;
        }

        .login-btn:hover {
          background-color: #043b2c;
        }

        input[list] {
          background-color: rgba(255,255,255,0.4);
          backdrop-filter: blur(5px);
        }

        ::placeholder {
          letter-spacing: 0.5px;
          font-weight: 500;
        }
      `}</style>
    </div>
  );
}

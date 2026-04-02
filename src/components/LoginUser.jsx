// 📌 src/pages/LoginUser.jsx
import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../config/firebase";
import { getDoc, doc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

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
    
    // 🛠️ FIX: Trim inputs to avoid invisible whitespace issues
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    try {
      const userCredential = await signInWithEmailAndPassword(auth, cleanEmail, cleanPassword);
      const user = userCredential.user;

      // Fetch role from Firestore
      const userDoc = await getDoc(doc(db, "users", user.uid));
      
      if (userDoc.exists()) {
        const userData = userDoc.data();
        const roleFromDb = userData.role || "buyer";
        
        saveEmailToHistory(cleanEmail);

        // 🛠️ FIX: Set storage first
        localStorage.setItem("role", roleFromDb);
        localStorage.setItem("useremail", cleanEmail);
        localStorage.setItem("username", userData.fullname || "");
        
        // Update App state
        setRole(roleFromDb);

        Swal.fire({
          icon: "success",
          title: "Login Successful!",
          text: `Welcome back, ${userData.fullname || "User"}`,
          timer: 1500,
          showConfirmButton: false
        });

        // Navigate after state update
        setTimeout(() => {
          navigate(roleFromDb === "buyer" ? "/buyer-dashboard" : "/dealer-dashboard");
        }, 100);

      } else {
        // Fallback for users without Firestore doc
        localStorage.setItem("role", "buyer");
        setRole("buyer");
        navigate("/buyer-dashboard");
      }
    } catch (err) {
      Swal.fire("Login Failed", "Invalid email or password ❌", "error");
    }
  };

  return (
    <div className="login-container d-flex justify-content-center align-items-center">
      <div className="login-card shadow-lg p-4 rounded">
        <h2 className="text-center mb-3 fw-bold" style={{letterSpacing:"2px"}}>User Login</h2>
        <p className="text-center text-muted mb-4 small">Access your premium dashboard</p>

        <form onSubmit={handleLogin}>
          
          <input
            type="email"
            className="form-control mb-3"
            placeholder="Enter Email"
            list="emailHistory"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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

          <button type="submit" className="btn login-btn w-100 mt-2">Login</button>
        </form>
      </div>

      <style>{`
        .login-container {
          height: 100vh;
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        .login-card {
          max-width: 420px;
          width: 90%;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          border-radius: 14px;
          border: 1px solid rgba(0,0,0,0.1);
        }

        .login-btn {
          background-color: #064e3b;
          color: #fff;
          padding: 10px;
          border-radius: 10px;
          font-weight: 600;
          letter-spacing: .5px;
          transition: all 0.3s ease;
        }

        .login-btn:hover {
          background-color: #043b2c;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(6, 78, 59, 0.2);
        }

        input[list] {
          background-color: rgba(255,255,255,0.4);
        }

        ::placeholder {
          letter-spacing: 0.5px;
          font-weight: 500;
          font-size: 0.9rem;
        }
        
        input:focus {
          border-color: #064e3b !important;
          box-shadow: 0 0 0 0.2rem rgba(6, 78, 59, 0.15) !important;
        }
      `}</style>
    </div>
  );
}

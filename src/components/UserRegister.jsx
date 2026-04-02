import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../config/firebase";
import { setDoc, doc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function UserRegister({ setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedRole, setSelectedRole] = useState("buyer"); // Default role
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    
    // 🛠️ FIX: Trim inputs to avoid invisible whitespace issues
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();
    const cleanName = fullname.trim();

    if (cleanPassword.length < 6) {
      Swal.fire("Weak Password", "Password should be at least 6 characters long.", "warning");
      return;
    }

    try {
      // Step 1: Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(auth, cleanEmail, cleanPassword);
      const user = userCredential.user;

      // Step 2: Save user profile to Firestore (primary data store)
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        fullname: cleanName,
        email: cleanEmail,
        phone,
        role: selectedRole,
        createdAt: new Date().toISOString()
      });

      // Step 3: Cache in localStorage for session (other components read from here)
      localStorage.setItem("role", selectedRole);
      localStorage.setItem("useremail", cleanEmail);
      localStorage.setItem("username", cleanName);
      
      // Update app-level state
      setRole(selectedRole);

      Swal.fire({
        icon: "success",
        title: "Registration Successful!",
        text: `Welcome to LuxDrive as a ${selectedRole.toUpperCase()}`,
        timer: 1500,
        showConfirmButton: false
      });

      // Navigate after state update
      setTimeout(() => {
        navigate(selectedRole === "buyer" ? "/buyer-dashboard" : "/dealer-dashboard");
      }, 100);

    } catch (err) {
      let errorMessage = "An error occurred during registration. Please try again.";
      if (err.code === "auth/email-already-in-use") {
        errorMessage = "This email is already registered. Please log in instead.";
      } else if (err.code === "auth/invalid-email") {
        errorMessage = "Please enter a valid email address.";
      } else if (err.code === "auth/weak-password") {
        errorMessage = "Your password is too weak. Please use at least 6 characters.";
      } else if (err.code === "permission-denied") {
        errorMessage = "Firestore permissions error. Please update your Firestore Security Rules in Firebase Console to allow writes.";
      }
      Swal.fire("Registration Error", errorMessage, "error");
    }
  };

  return (
    <div className="register-container d-flex justify-content-center align-items-center">
      <div className="register-card p-4 rounded shadow-lg">
        <h2 className="text-center fw-bold mb-2" style={{ letterSpacing: "1px" }}>Create Account</h2>
        <p className="text-center text-muted mb-4 small">Join LuxDrive & explore premium luxury models</p>

        <form onSubmit={handleRegister}>
          {/* Role Selection */}
          <div className="mb-3">
            <label className="form-label fw-semibold text-muted small">I want to register as a:</label>
            <div className="d-flex gap-2">
              <button
                type="button"
                className={`btn btn-sm w-50 py-2 ${selectedRole === "buyer" ? "btn-dark active-role" : "btn-outline-dark"}`}
                onClick={() => setSelectedRole("buyer")}
              >
                <i className="fas fa-shopping-cart me-1"></i>Buyer
              </button>
              <button
                type="button"
                className={`btn btn-sm w-50 py-2 ${selectedRole === "dealer" ? "btn-dark active-role" : "btn-outline-dark"}`}
                onClick={() => setSelectedRole("dealer")}
              >
                <i className="fas fa-handshake me-1"></i>Dealer
              </button>
            </div>
          </div>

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
            type="email"
            className="form-control mb-3"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password (Min. 6 chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn register-btn w-100 mt-2">
            Register as {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}
          </button>
        </form>
      </div>

      <style>{`
        .register-container {
          min-height: 100vh;
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed;
          padding: 20px 15px;
        }

        .register-card {
          max-width: 420px;
          width: 100%;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          border-radius: 14px;
          border: 1px solid rgba(0,0,0,0.1);
        }

        .register-btn {
          background-color: #064e3b;
          color: #fff;
          font-weight: 600;
          border-radius: 10px;
          padding: 10px 0;
          letter-spacing: 0.5px;
          transition: all 0.3s ease;
        }

        .register-btn:hover {
          background-color: #043b2c;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(6, 78, 59, 0.2);
        }
        
        .active-role {
          background-color: #064e3b !important;
          border-color: #064e3b !important;
        }
        
        input:focus {
          border-color: #064e3b !important;
          box-shadow: 0 0 0 0.2rem rgba(6, 78, 59, 0.15) !important;
        }

        /* Responsive styles */
        @media (max-width: 576px) {
          .register-container {
            padding: 15px 10px;
            background-attachment: scroll;
          }
          .register-card {
            width: 100%;
            padding: 20px 16px !important;
            border-radius: 10px;
          }
          .register-card h2 {
            font-size: 1.4rem;
          }
          .register-card .form-control {
            font-size: 0.95rem;
            padding: 10px 12px;
          }
          .register-btn {
            padding: 12px 0;
            font-size: 0.95rem;
          }
        }

        @media (max-width: 380px) {
          .register-card {
            padding: 16px 12px !important;
          }
          .register-card h2 {
            font-size: 1.25rem;
          }
        }
      `}</style>
    </div>
  );
}

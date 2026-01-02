import React, { useEffect, useState } from "react";
import { db } from "../config/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

export default function BookingHistory() {
  const [history, setHistory] = useState([]);
  const userEmail = localStorage.getItem("useremail");

  useEffect(() => {
    if (!userEmail) return;

    const fetchHistory = async () => {
      const q = query(
        collection(db, "bookings"),
        where("userEmail", "==", userEmail)
      );

      const snap = await getDocs(q);
      const data = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setHistory(data);
    };

    fetchHistory();
  }, [userEmail]);

  return (
    <div className="container py-5">

      <h2 className="fw-bold text-center mb-5" style={{ letterSpacing: "1px" }}>
        📦 Your Booking History
      </h2>

      {history.length === 0 ? (
        <h4 className="text-center text-muted">
          You haven’t booked any cars yet 🚗
        </h4>
      ) : (
        <div className="row g-4">
          {history.map((b, index) => (
            <div key={b.id} className="col-12 col-md-6 col-lg-4">
              <div className="history-card p-3 shadow h-100">

                {/* 🚘 Car Image */}
                {b.image && (
                  <img
                    src={b.image}
                    alt={b.carName}
                    className="img-fluid rounded mb-3"
                    style={{
                      height: "180px",
                      width: "100%",
                      objectFit: "cover"
                    }}
                  />
                )}

                {/* 🚗 Car Info */}
                <h5 className="fw-bold">{b.carName}</h5>
                <p className="text-muted mb-1">
                  Order ID: #{b.id.slice(0, 6).toUpperCase()}
                </p>

                <p className="mb-1">
                  <strong>Price:</strong> ₹{b.price}
                </p>

                <p className="mb-1">
                  <strong>Booked On:</strong> {b.bookingDate}
                </p>

                <p className="mb-1">
                  <strong>Time:</strong> {b.bookingTime}
                </p>

                <p className="mb-2">
                  <strong>Delivery:</strong>{" "}
                  <span className="text-primary fw-semibold">
                    {b.deliveryDate}
                  </span>
                </p>

                {/* 📌 Status */}
                <span className="badge bg-success mb-3">
                  {b.status === "confirmed" ? "Confirmed ✔" : b.status}
                </span>

                {/* 🎯 Action Buttons */}
                <div className="d-grid gap-2 mt-3">
                  <button className="btn bill-btn">
                    Download Invoice 🧾
                  </button>
                  <button className="btn review-btn">
                    Write Review ⭐
                  </button>
                  <button className="btn support-btn">
                    Contact Support 📩
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

      {/* 🎨 Home Page Styling */}
      <style>{`
        body {
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        .history-card {
          background-image: url("https://img.freepik.com/free-vector/elegant-business-background-with-white-lines_1361-3951.jpg?semt=ais_hybrid&w=740&q=80");
          background-size: cover;
          background-position: center;
          backdrop-filter: blur(8px);
          border-radius: 14px;
          border: 1px solid rgba(255,255,255,0.4);
          transition: transform 0.3s ease;
        }

        .history-card:hover {
          transform: translateY(-6px);
        }

        .bill-btn {
          background-color: #212529;
          color: white;
          font-weight: 600;
          border-radius: 8px;
        }

        .review-btn {
          background-color: #064e3b;
          color: white;
          font-weight: 600;
          border-radius: 8px;
        }

        .support-btn {
          background-color: #9ca3af;
          color: black;
          font-weight: 600;
          border-radius: 8px;
        }

        .bill-btn:hover { background-color: #000; }
        .review-btn:hover { background-color: #043b2c; }
        .support-btn:hover { background-color: #6b7280; }
      `}</style>

    </div>
  );
}

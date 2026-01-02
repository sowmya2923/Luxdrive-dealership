// 📌 RequestsStatus.jsx (Enhanced + Working)
import React, { useEffect, useState } from "react";
import { db } from "../config/firebase";
import {
  collection,
  getDocs,
  updateDoc,
  doc,
  addDoc
} from "firebase/firestore";

export default function RequestsStatus() {
  const [requests, setRequests] = useState([]);

  const fetchAll = async () => {
    const snap = await getDocs(collection(db, "carRequests"));
    setRequests(snap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  const acceptRequest = async (request) => {
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 7);

    // 1️⃣ Update request
    await updateDoc(doc(db, "carRequests", request.id), {
      status: "accepted",
      deliveryDate: deliveryDate.toLocaleDateString()
    });

    // 2️⃣ CREATE BOOKING (THIS FIXES PURCHASE HISTORY)
    await addDoc(collection(db, "bookings"), {
      userEmail: request.userEmail,
      carName: request.carName,
      price: request.price || "N/A",
      image: request.image || "",
      bookingDate: new Date().toLocaleDateString(),
      bookingTime: new Date().toLocaleTimeString(),
      deliveryDate: deliveryDate.toLocaleDateString(),
      status: "confirmed"
    });

    fetchAll();
  };

  useEffect(() => {
    fetchAll();
  }, []);

  return (
    <div className="container mt-5">

      {/* ⭐ Total Requests */}
      <h2 className="fw-bold text-center mb-3">
        📦 Bookings Received: {requests.length}
      </h2>

      {requests.length === 0 ? (
        <h4 className="text-center text-danger mt-5">
          No requests yet 📭
        </h4>
      ) : (
        <table className="table table-bordered text-center shadow request-table">
          <thead className="table-dark">
            <tr>
              <th>User</th>
              <th>Car</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Request Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((r, index) => (
              <tr key={r.id}>
                <td>User{index + 1}</td>
                <td>{r.carName}</td>
                <td>{r.userEmail}</td>
                <td>+91 98765 432{String(index + 1).padStart(2, "0")}</td>
                <td>{r.date || "N/A"}</td>

                <td className={
                  r.status === "accepted"
                    ? "text-success fw-bold"
                    : "text-warning fw-bold"
                }>
                  {r.status}
                  {r.status === "accepted" && (
                    <div className="small text-muted">
                      Delivery: {r.deliveryDate}
                    </div>
                  )}
                </td>

                <td>
                  {r.status === "pending" && (
                    <button
                      className="btn btn-primary"
                      onClick={() => acceptRequest(r)}
                    >
                      Accept
                    </button>
                  )}

                  {r.status === "accepted" && (
                    <button className="btn btn-success" disabled>
                      Confirmed ✔️
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* 🌄 Home Page Styling */}
      <style>{`
        body {
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-attachment: fixed;
        }
        .request-table {
          background-image: url("https://img.freepik.com/free-vector/elegant-business-background-with-white-lines_1361-3951.jpg?semt=ais_hybrid&w=740&q=80");
          background-size: cover;
          backdrop-filter: blur(4px);
          border-radius: 12px;
        }
      `}</style>
    </div>
  );
}

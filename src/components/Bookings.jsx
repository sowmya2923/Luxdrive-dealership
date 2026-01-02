import React, { useEffect, useState } from "react";
import { db } from "../config/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    const snap = await getDocs(collection(db, "bookings"));
    const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    setBookings(list);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="fw-bold text-center mb-4">📑 Confirmed Bookings</h2>

      {!bookings.length ? (
        <h4 className="text-center text-muted mt-5">No bookings yet 📭</h4>
      ) : (
        <div className="table-responsive shadow p-3 rounded" 
          style={{
            backgroundImage: `url("http://www.solidbackgrounds.com/images/2880x1800/2880x1800-light-gray-solid-color-background.jpg")`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          <table className="table table-hover text-center align-middle">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>User</th>
                <th>Car</th>
                <th>Email</th>
                <th>Price</th>
                <th>Booking Date</th> {/* ✅ Corrected */}
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b, index) => (
                <tr key={b.id}>
                  <td>{index + 1}</td>
                  <td>User{index + 1}</td>
                  <td>{b.carName}</td>
                  <td>user{index + 1}@gmail.com</td>
                  <td className="text-success fw-bold">₹{b.price}</td>
                  <td>{b.date}</td>
                  <td>
                    <span className="badge bg-success">Booked ✔️</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <style>{`
        body { background-color: #f6f7f8; }
        table { font-size: 0.95rem; border-radius: 8px; overflow: hidden; }
        .table tbody tr:hover { background-color: #e9ecef; transition: 0.2s; }
      `}</style>
    </div>
  );
}

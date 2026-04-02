// 📌 ModelsPage.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../config/firebase";
import { collection, getDocs, addDoc, query, where } from "firebase/firestore";

export default function ModelsPage() {
  const { brand } = useParams();
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);
  const [requests, setRequests] = useState([]);

  const userName = localStorage.getItem("username") || "Guest";
  const userEmail = localStorage.getItem("useremail") || "unknown@gmail.com";

  const fetchCars = async () => {
    try {
      const snap = await getDocs(collection(db, "cars"));
      const filtered = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(c => c.brand?.toLowerCase().includes(brand.toLowerCase().trim()));
      setCars(filtered);
    } catch (err) {
      console.warn("Could not fetch cars:", err.message);
    }
  };

  const fetchRequests = async () => {
    try {
      const q = query(collection(db, "carRequests"), where("userEmail", "==", userEmail));
      const snap = await getDocs(q);
      setRequests(snap.docs.map(d => ({ requestId: d.id, ...d.data() })));
    } catch (err) {
      console.warn("Could not fetch requests:", err.message);
    }
  };

  useEffect(() => {
    fetchCars();
    fetchRequests();
  }, [brand]);

  const sendRequest = async (car) => {
    await addDoc(collection(db, "carRequests"), {
      userName,
      userEmail,
      carId: car.id,
      carName: `${car.brand} ${car.model}`,
      status: "pending"
    });
    alert("Request sent to admin! 🚗");
    fetchRequests();
  };

  const getStatus = (carId) => {
    const req = requests.find(r => r.carId === carId);
    return req ? req.status : "none";
  };

  return (
    <div className="container mt-5">
      <h2 className="fw-bold text-center" style={{letterSpacing:"1px"}}>{brand} Models</h2>

      {cars.length === 0 ? (
        <h5 className="text-center text-danger">No cars found for {brand}.</h5>
      ) : (
        <div className="row g-4 mt-4">
          {cars.map(car => {
            const status = getStatus(car.id);

            return (
              <div key={car.id} className="col-12 col-md-6 col-lg-4">
                <div className="card car-card shadow text-center p-3">

                  <img 
                    src={car.image} 
                    alt="" 
                    height="180" 
                    className="rounded mb-3" 
                    style={{objectFit:"cover", borderRadius:"8px"}} 
                  />

                  <h4 className="fw-semibold">{car.brand} {car.model}</h4>
                  <p className="text-muted">{car.fuelType}</p>
                  <h5 className="text-success fw-bold">₹ {car.price}</h5>

                  {status === "none" && (
                    <button className="book-btn" onClick={() => sendRequest(car)}>
                      Book 🚗
                    </button>
                  )}

                  {status === "pending" && (
                    <button className="pending-btn" disabled>Pending ⏳</button>
                  )}

                  {status === "accepted" && (
                    <button className="confirm-btn" onClick={() => navigate(`/book/${car.id}`)}>
                      Confirm ✔️
                    </button>
                  )}

                  {status === "booked" && (
                    <button className="done-btn" disabled>Booked 🎉</button>
                  )}

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 🎨 ------ STYLING ADDED BELOW ------ */}
      <style>
      {`
        /* 🌄 Background like Home Page */
        body {
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          background-repeat: no-repeat;
        }

        /* 🖼 Card Background */
        .car-card {
          background-image: url("https://img.freepik.com/free-vector/elegant-business-background-with-white-lines_1361-3951.jpg");
          background-size: cover;
          background-position: center;
          border-radius: 12px;
          backdrop-filter: blur(4px);
          border: 1px solid rgba(255,255,255,0.3);
          transition: 0.3s;
        }

        .car-card:hover {
          transform: translateY(-6px);
          box-shadow: 0px 10px 20px rgba(0,0,0,0.25);
        }

        /* 🌿 Common Button Style (Centered, Dark Green, Smaller) */
        .book-btn, .pending-btn, .confirm-btn, .done-btn {
          display: block;
          width: 40%;               /* smaller width */
          margin: 10px auto;
          padding: 6px 0;
          border-radius: 10px;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .book-btn {
          background-color: #064e3b !important;
          color: white !important;
        }
        .book-btn:hover { background-color: #043b2c !important; }

        .pending-btn {
          background-color: #e0a800 !important;
          color: white;
        }

        .confirm-btn {
          background-color: #198754 !important;
          color: white;
        }

        .done-btn {
          background-color: #6c757d !important;
          color: white;
        }

        @media (max-width: 768px) {
          .book-btn, .pending-btn, .confirm-btn, .done-btn { width: 60%; }
        }
      `}
      </style>
    </div>
  );
}

// src/components/ViewDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../config/firebase";
import { doc, getDoc, addDoc, collection } from "firebase/firestore";

const ViewDetails = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);

  const userName = localStorage.getItem("username") || "Guest";
  const userEmail = localStorage.getItem("useremail") || "unknown@gmail.com";

  useEffect(() => {
    const fetchCarDetails = async () => {
      const carRef = doc(db, "cars", id);
      const carSnap = await getDoc(carRef);
      if (carSnap.exists()) setCar(carSnap.data());
    };
    fetchCarDetails();
  }, [id]);

  if (!car) return <h2 className="text-center mt-5 fw-bold">Loading...</h2>;

  const sendRequest = async () => {
    await addDoc(collection(db, "carRequests"), {
      userName,
      userEmail,
      carName: `${car.brand} ${car.model}`,
      carId: id,
      status: "pending",
      date: new Date().toLocaleDateString()
    });
    alert("Request Sent to Admin! 🚗");
  };

  return (
    <div className="container mt-5 view-container">

      <h2 className="fw-bold text-center mb-5">{car.brand} - {car.model}</h2>

      <div className="row align-items-center gy-4 details-box">

        <div className="col-md-6 text-center">
          <img
            src={car.image}
            alt={car.model}
            className="img-fluid rounded shadow car-img"
          />
        </div>

        <div className="col-md-6 car-info">
          <h3 className="fw-bold">{car.model}</h3>
          <p><strong>Brand:</strong> {car.brand}</p>
          <p><strong>Price:</strong> ₹{car.price}</p>
          <p><strong>Fuel Type:</strong> {car.fuelType}</p>
          <p><strong>Year:</strong> {car.year}</p>
          <p className={`fw-bold ${car.status === "In Stock" ? "text-success" : "text-danger"}`}>
            {car.status}
          </p>
        </div>
      </div>

      <div className="mt-5 p-4 rounded description-box">
        <h4 className="fw-bold mb-2">Vehicle Description</h4>
        <p>{car.description}</p>
      </div>

      <div className="test-drive-banner rounded shadow text-center">
        <div className="banner-overlay">
          <h1>TEST DRIVE</h1>
          <p>Drive the {car.brand}. Feel the difference on road.</p>
          <button className="btn btn-light px-4 mt-2">Book Test Drive</button>
        </div>
      </div>

      <div className="text-center mt-4 mb-5">
        <button
          className="btn px-5 py-2 fw-semibold"
          style={{
            backgroundColor: "#ffc107",   // Bootstrap warning yellow
            color: "black",               // text color for contrast
            borderRadius: "10px"
          }}
          onClick={sendRequest}
        >
          Request to Buy 🚗
        </button>
      </div>



      {/* ================= STYLING SECTION ================= */}
      <style>{`
        body {
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-attachment: fixed;
          background-position: center;
        }

        .details-box {
          background: url("http://www.solidbackgrounds.com/images/2880x1800/2880x1800-light-gray-solid-color-background.jpg");
          background-size: cover;
          border-radius: 15px;
          padding: 25px;
          border: 1px solid rgba(255,255,255,0.5);
          backdrop-filter: blur(5px);
        }

        .car-img {
          height: 350px;
          width: 100%;
          object-fit: cover;
          border-radius: 12px;
          border: 2px solid #ddd;
        }

        .car-info {
          line-height: 1.7;
        }

        .description-box {
          background: #ffffff90;
          border: 1px solid #ccc;
          backdrop-filter: blur(4px);
        }

        .test-drive-banner {
          background-image: url("https://assets.volkswagen.com/is/image/volkswagenag/Book%20a%20Test%20Drive?Zml0PWNyb3AsMSZmbXQ9cG5nJndpZD04MDAmYWxpZ249MC4wMCwwLjAwJmJmYz1vZmYmYzRiMA==");
          background-size: cover;
          background-position: center;
          height: 350px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 50px;
        }

        .banner-overlay {
          background: rgba(0,0,0,0.45);
          padding: 25px;
          border-radius: 10px;
          color: white;
          width: 60%;
        }

        .buy-btn {
          background-color: #064e3b !important; 
          color: white !important;
          border-radius: 10px;
          width: 250px;
        }

        .buy-btn:hover {
          background-color: #043b2c !important;
        }
      `}</style>
    </div>
  );
};

export default ViewDetails;

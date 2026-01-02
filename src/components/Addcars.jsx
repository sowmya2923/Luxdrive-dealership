import React, { useState, useEffect } from "react";
import { db } from "../config/firebase";
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import { CLOUDINARY_CONFIG } from "../config/cloudinary";

export default function Addcars() {

  const [car, setCar] = useState({
    model: "",
    brand: "",
    price: "",
    fuelType: "",
    status: "",
    year: "",
    description: "",
    imageFile: null,
    image: ""
  });

  const [existingCars, setExistingCars] = useState([]);

  const fetchCars = async () => {
    const snap = await getDocs(collection(db, "cars"));
    const carsList = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setExistingCars(carsList);
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!car.imageFile) {
      return Swal.fire("⚠️ Select an image first!", "", "warning");
    }

    try {
      Swal.fire({
        title: "Uploading...",
        text: "Please wait",
        allowOutsideClick: false,
        showConfirmButton: false
      });

      const formData = new FormData();
      formData.append("file", car.imageFile);
      formData.append("upload_preset", CLOUDINARY_CONFIG.uploadPreset);

      const cloudRes = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/image/upload`,
        { method: "POST", body: formData }
      );

      const cloudData = await cloudRes.json();
      const imageURL = cloudData.secure_url;

      await addDoc(collection(db, "cars"), {
        model: car.model,
        brand: car.brand,
        price: car.price,
        fuelType: car.fuelType,
        status: car.status,
        year: car.year,
        description: car.description,
        image: imageURL
      });

      Swal.fire("🚗 Car Added!", "Vehicle uploaded successfully.", "success");
      fetchCars();

      setCar({
        model: "",
        brand: "",
        price: "",
        fuelType: "",
        status: "",
        year: "",
        description: "",
        imageFile: null,
        image: ""
      });

    } catch (error) {
      Swal.fire("❌ Upload Failed!", error.message, "error");
    }
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "cars", id));
    Swal.fire("Deleted!", "Vehicle removed.", "success");
    fetchCars();
  };

  return (
    <div className="container mt-4">
      <h2 className="fw-bold text-center mb-4"> Add Vehicle to LuxDrive Inventory</h2>

      <form className="col-md-6 mx-auto p-4"
        style={{ background: "#f8f9fa", borderRadius: "10px", boxShadow: "0 0 10px rgba(0,0,0,0.2)" }}
        onSubmit={handleSubmit}
      >

        <input className="form-control mb-2" placeholder="Car Model (BMW M4)"
          value={car.model} onChange={e => setCar({ ...car, model: e.target.value })} />

        <input className="form-control mb-2" placeholder="Brand (BMW, Audi...)"
          value={car.brand} onChange={e => setCar({ ...car, brand: e.target.value })} />

        <input className="form-control mb-2" placeholder="Price (₹)"
          value={car.price} onChange={e => setCar({ ...car, price: e.target.value })} />

        <select className="form-control mb-2"
          value={car.fuelType} onChange={e => setCar({ ...car, fuelType: e.target.value })}>
          <option>-- Fuel Type --</option>
          <option>Petrol</option>
          <option>Diesel</option>
          <option>Electric</option>
        </select>

        <select className="form-control mb-2"
          value={car.status} onChange={e => setCar({ ...car, status: e.target.value })}>
          <option>-- Status --</option>
          <option>In Stock</option>
          <option>Sold Out</option>
        </select>

        <input type="file" className="form-control mb-2" accept="image/*"
          onChange={(e) => setCar({ ...car, imageFile: e.target.files[0] })} />

        <input className="form-control mb-2" placeholder="Year (e.g., 2023)"
          value={car.year} onChange={e => setCar({ ...car, year: e.target.value })} />

        <textarea className="form-control mb-2" placeholder="Engine, specs, performance..."
          value={car.description} onChange={e => setCar({ ...car, description: e.target.value })}></textarea>

        <button className="btn btn-dark w-100 mt-2">Add Vehicle</button>
      </form>


      <h3 className="fw-bold mt-5 text-center">Current Inventory</h3>

      <div className="row mt-4">
        {existingCars.length === 0 && (
          <p className="text-center text-danger">No cars added yet.</p>
        )}

        {existingCars.map((car) => (
          <div key={car.id} className="col-md-4 mb-3">
            <div className="card custom-card p-3 shadow-sm position-relative">
              <input
                className="form-control mb-2"
                type="text"
                placeholder="Car Model (BMW M4)"
                value={car.model}
                onChange={e => setCar({ ...car, model: e.target.value })}
              />

              <input
                className="form-control mb-2"
                type="text"
                placeholder="Brand (BMW, Audi, Mercedes)"
                value={car.brand}
                onChange={e => setCar({ ...car, brand: e.target.value })}
              />

              <input
                className="form-control mb-2"
                type="text"
                placeholder="Price (₹)"
                value={car.price}
                onChange={e => setCar({ ...car, price: e.target.value })}
              />

              <select
                className="form-control mb-2"
                value={car.fuelType}
                onChange={e => setCar({ ...car, fuelType: e.target.value })}
              >
                <option>-- Fuel Type --</option>
                <option>Petrol</option>
                <option>Diesel</option>
                <option>Electric</option>
              </select>

              <select
                className="form-control mb-2"
                value={car.status}
                onChange={e => setCar({ ...car, status: e.target.value })}
              >
                <option>-- Status --</option>
                <option>In Stock</option>
                <option>Sold Out</option>
              </select>

              <input
                className="form-control mb-2"
                type="text"
                placeholder="Year (e.g., 2023)"
                value={car.year}
                onChange={e => setCar({ ...car, year: e.target.value })}
              />

              <textarea
                className="form-control mb-2"
                placeholder="Description / Engine / Specs"
                value={car.description}
                onChange={e => setCar({ ...car, description: e.target.value })}
              ></textarea>

              {/* Optional: Update image */}
              <input
                className="form-control mb-2"
                type="file"
                accept="image/*"
                onChange={(e) => setCar({ ...car, imageFile: e.target.files[0] })}
              />

              {/* View + Delete buttons side by side */}
              <div className="d-flex justify-content-between mt-2">
                <Link to={`/details/${car.id}`} className="btn-view-small me-2">View</Link>
                <button className="btn-delete-small" onClick={() => handleDelete(car.id)}>Delete</button>
              </div>

            </div>
          </div>
        ))}
      </div>


      {/* 🎨 ----------- STYLES ----------- */}
      <style>
        {`
        body {
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        .custom-card {
          background-image: url("http://www.solidbackgrounds.com/images/2880x1800/2880x1800-light-gray-solid-color-background.jpg");
          background-size: cover;
          background-position: center;
          border-radius: 12px;
          backdrop-filter: blur(4px);
          border: 1px solid rgba(255,255,255,0.3);
        }

        /* ✏️ Pencil Icon */
        .edit-icon {
          position: absolute;
          top: 10px;
          right: 12px;
          background: rgba(0,0,0,0.6);
          color: white;
          padding: 5px 8px;
          border-radius: 6px;
          font-size: 18px;
          text-decoration: none;
        }
        .edit-icon:hover { background: rgba(0,0,0,0.85); }

        /* Side-by-side buttons */
        .btn-view-small {
          background-color: #4b5563 !important;
          color: white !important;
          padding: 6px 0;
          width: 48%;
          border-radius: 8px;
          text-align: center;
        }
        .btn-view-small:hover { background-color: #374151 !important; }

        .btn-delete-small {
          background-color: #1f2937 !important;
          color: white !important;
          padding: 6px 0;
          width: 48%;
          border-radius: 8px;
          border: none;
        }
        .btn-delete-small:hover { background-color: #111827 !important; }
      `}
      </style>

    </div>
  );
}

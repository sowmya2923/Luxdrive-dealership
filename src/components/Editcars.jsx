import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../config/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { CLOUDINARY_CONFIG } from "../config/cloudinary";
import Swal from "sweetalert2";

export default function Editcars() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [car, setCar] = useState({
    model: "",
    brand: "",
    price: "",
    fuelType: "",
    status: "",
    year: "",
    description: "",
    image: "",
    imageFile: null
  });

  const fetchCar = async () => {
    const carRef = doc(db, "cars", id);
    const snap = await getDoc(carRef);
    if (snap.exists()) setCar(snap.data());
  };

  useEffect(() => {
    fetchCar();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      Swal.fire({ title: "Updating...", showConfirmButton: false });

      let imageURL = car.image;

      if (car.imageFile) {
        const formData = new FormData();
        formData.append("file", car.imageFile);
        formData.append("upload_preset", CLOUDINARY_CONFIG.uploadPreset);

        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/image/upload`,
          { method: "POST", body: formData }
        );

        const imgData = await res.json();
        imageURL = imgData.secure_url;
      }

      await updateDoc(doc(db, "cars", id), { ...car, image: imageURL });

      Swal.fire("🚗 Car Updated Successfully!", "", "success");
      navigate("/addcars");

    } catch (err) {
      Swal.fire("❌ Update Failed", err.message, "error");
    }
  };

  return (
    <div className="container mt-5 edit-container">
      <h2 className="fw-bold text-center mb-4">✏️ Update Car Information</h2>

      <form className="col-md-6 mx-auto p-4 edit-card" onSubmit={handleUpdate}>

        <input className="form-control mb-2" value={car.model}
          onChange={e => setCar({ ...car, model: e.target.value })}
          placeholder="Car Model" />

        <input className="form-control mb-2" value={car.brand}
          onChange={e => setCar({ ...car, brand: e.target.value })}
          placeholder="Brand" />

        <input className="form-control mb-2" value={car.price}
          onChange={e => setCar({ ...car, price: e.target.value })}
          placeholder="Price (₹)" />

        <select className="form-control mb-2" value={car.fuelType}
          onChange={e => setCar({ ...car, fuelType: e.target.value })}>
          <option>-- Fuel Type --</option>
          <option>Petrol</option>
          <option>Diesel</option>
          <option>Electric</option>
        </select>

        <select className="form-control mb-2" value={car.status}
          onChange={e => setCar({ ...car, status: e.target.value })}>
          <option>-- Status --</option>
          <option>In Stock</option>
          <option>Sold Out</option>
        </select>

        <input className="form-control mb-2" value={car.year}
          onChange={e => setCar({ ...car, year: e.target.value })}
          placeholder="Year" />

        <textarea className="form-control mb-2" value={car.description}
          onChange={e => setCar({ ...car, description: e.target.value })}
          placeholder="Engine, Specs, Features.."></textarea>

        <input type="file" className="form-control mb-3" accept="image/*"
          onChange={(e) => setCar({ ...car, imageFile: e.target.files[0] })} />

        <button className="btn update-btn w-50 mx-auto d-block mt-2">
          Update Vehicle
        </button>
      </form>

      {/* 🌄 Styling imported from Home Page  */}
      <style>{`
        body {
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        .edit-card {
          background-image: url("http://www.solidbackgrounds.com/images/2880x1800/2880x1800-light-gray-solid-color-background.jpg");
          background-size: cover;
          background-position: center;
          border-radius: 14px;
          padding: 25px;
          border: 1px solid rgba(0,0,0,0.2);
        }

        .update-btn {
          background-color: #064e3b !important;
          color: #fff !important;
          border-radius: 10px !important;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .update-btn:hover {
          background-color: #043b2c !important;
        }
      `}</style>
    </div>
  );
}

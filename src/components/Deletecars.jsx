import React, { useEffect, useState } from "react";
import { db } from "../config/firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import Swal from "sweetalert2";

export default function DeleteCar() {

  const [cars, setCars] = useState([]);

  const fetchCars = async () => {
    const snap = await getDocs(collection(db, "cars"));
    setCars(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "cars", id));
    Swal.fire("Car Deleted Successfully!", "The car has been removed from stock.", "success");
    fetchCars(); // refresh list
  };

  return (
    <div className="container mt-4">
      <h2 className="fw-bold text-center mb-4">Delete Car From Stock</h2>

      <div className="row">
        {cars.length === 0 && <p className="text-center">No cars available to delete.</p>}

        {cars.map((car) => (
          <div key={car.id} className="col-md-4 mb-3">
            <div className="card p-3">
              <img src={car.image} alt="" className="img-fluid mb-2" />
              <h5>{car.model}</h5>
              <p className="fw-bold text-success">{car.price}</p>
              <span className={`badge ${car.status === "In Stock" ? "bg-success" : "bg-danger"}`}>
                {car.status}
              </span>
              <button
                className="btn btn-danger w-100 mt-3"
                onClick={() => handleDelete(car.id)}
              >
                Delete Car
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// src/components/Dashboard.jsx
import React from "react";
import Addcars from "./Addcars.jsx"; // import the AddCar logic you wrote

export default function Dashboard() {
  return (
    <div className="container mt-4">
      <h2 className="text-center fw-bold mb-4">Admin Dashboard</h2>
      <p className="text-center text-muted">Manage inventory, stock and enquiries</p>

      {/* Display AddCar form directly on dashboard */}
      <Addcars />
    </div>
  );
}

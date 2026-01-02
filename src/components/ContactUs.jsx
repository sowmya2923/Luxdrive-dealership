import React, { useState } from "react";
import { db } from "../config/firebase";   // ✔ CORRECT
import { collection, addDoc } from "firebase/firestore";
import Swal from "sweetalert2";

export default function ContactUs() {
  const [form, setForm] = useState({ name: "", email: "", enquiry: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.enquiry) {
      return Swal.fire("All fields are required!", "", "warning");
    }

    try {
      await addDoc(collection(db, "contactRequests"), {
        name: form.name,
        email: form.email,
        enquiry: form.enquiry,
        date: new Date()
      });

      Swal.fire("Enquiry Sent Successfully!", "Admin will contact you soon.", "success");
      setForm({ name: "", email: "", enquiry: "" });
      
    } catch (error) {
      Swal.fire("Error Occurred!", error.message, "error");
    }
  };

  return (
    <div className="container col-md-6 col-lg-5 mt-5 mb-5 p-4 rounded"
         style={{ background: "#f8f9fa", boxShadow: "0 0 12px rgba(0,0,0,0.1)" }}>

      <h3 className="text-center fw-bold mb-4">Contact Us</h3>

      <form onSubmit={handleSubmit}>
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Full Name"
          className="form-control mb-3"
        />

        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Email"
          className="form-control mb-3"
        />

        <textarea
          value={form.enquiry}
          onChange={(e) => setForm({ ...form, enquiry: e.target.value })}
          className="form-control mb-3"
          rows="4"
          placeholder="Type your enquiry"
        ></textarea>

        <button className="btn btn-warning w-100 fw-bold">Submit</button>
      </form>
    </div>
  );
}

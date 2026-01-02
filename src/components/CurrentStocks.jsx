import React, { useEffect, useState } from "react";
import { db } from "../config/firebase";
import { collection, getDocs } from "firebase/firestore";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import "bootstrap/dist/css/bootstrap.min.css";

ChartJS.register(BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend);

export default function CurrentStocks() {
  const [cars, setCars] = useState([]);

  const fetchCars = async () => {
    try {
      const snap = await getDocs(collection(db, "cars"));
      const list = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setCars(list);
    } catch (error) {
      console.error("Error fetching cars:", error);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  if (!cars.length) {
    return <h3 className="text-center mt-5">⏳ Loading car stock data...</h3>;
  }

  const inStock = cars.filter(c => c.status?.toLowerCase() === "in stock").length;
  const sold = cars.filter(c => c.status?.toLowerCase() === "sold out").length;

  const COLORS = ["#1E88E5", "#FF7043"];

  const barData = {
    labels: ["In Stock", "Sold"],
    datasets: [
      {
        label: "Car Inventory",
        data: [inStock, sold],
        backgroundColor: COLORS,
        borderRadius: 6,
        barThickness: 35,
      },
    ],
  };

  const pieData = {
    labels: ["In Stock", "Sold"],
    datasets: [
      {
        data: [inStock, sold],
        backgroundColor: COLORS,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: { y: { beginAtZero: true } },
  };

  return (
    <div className="stock-page container" style={{ marginTop: "120px" }}>
      <h2 className="fw-bold text-center mb-2" style={{letterSpacing:"2px"}}>
        📊 LuxDrive Current Stock Analytics
      </h2>
      <p className="text-center text-secondary mb-5">Live stock overview & distribution 📌</p>

      <div className="row g-4 mb-5 justify-content-center">

        {/* BAR CHART */}
        <div className="col-12 col-md-6 d-flex justify-content-center">
          <div className="card stock-card p-4 w-100" style={{ height: "380px" }}>
            <h5 className="text-center chart-title">📦 Stock Overview</h5>
            <div className="chart-box">
              <Bar data={barData} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* PIE CHART */}
        <div className="col-12 col-md-6 d-flex justify-content-center">
          <div className="card stock-card p-4 w-100" style={{ height: "380px" }}>
            <h5 className="text-center chart-title">🎯 Sales Distribution</h5>
            <div className="chart-box">
              <Pie data={pieData} options={{ responsive: true, maintainAspectRatio: false }} />
            </div>
          </div>
        </div>

      </div>

      {/* 🔥 HOME-PAGE STYLE APPLIED HERE */}
      <style>{`
        body {
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        .stock-card {
          background-image: url("https://img.freepik.com/free-vector/elegant-business-background-with-white-lines_1361-3951.jpg?semt=ais_hybrid&w=740&q=80");
          background-size: cover;
          background-position: center;
          border-radius: 14px;
          border: 1px solid rgba(255,255,255,0.35);
          backdrop-filter: blur(8px);
          box-shadow: 0 6px 20px rgba(0,0,0,0.2);
        }

        .chart-title {
          font-weight: 700;
          font-size: 1.1rem;
          letter-spacing: 0.5px;
        }

        .chart-box { height: 290px; }
      `}</style>

    </div>
  );
}

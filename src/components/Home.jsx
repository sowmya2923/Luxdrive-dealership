import { useEffect, useState } from "react";
import { db } from "../config/firebase";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";

export default function Home() {

  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");
  const [filterBy, setFilterBy] = useState("");

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const snap = await getDocs(collection(db, "cars"));
        const carsData = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setCars(carsData);
      } catch (error) {
        console.error("Error fetching cars:", error);
      }
    };
    fetchCars();
  }, []);

  // 🔍 Dynamic search based on selected filter
  const filteredCars = cars.filter(car => {
    if (!search) return true;

    const value = search.toLowerCase();

    switch (filterBy) {
      case "brand":
        return car.brand?.toLowerCase().includes(value);
      case "model":
        return car.model?.toLowerCase().includes(value);
      case "fuel":
        return car.fuel?.toLowerCase().includes(value);
      case "price":
        return String(car.price).includes(value);
      case "status":
        return car.status?.toLowerCase().includes(value);
      default:
        // Default global search
        return (
          car.brand?.toLowerCase().includes(value) ||
          car.model?.toLowerCase().includes(value)
        );
    }
  });

  return (
    <div className="container py-5">

      <h2 className="text-center fw-bold mb-4" style={{ letterSpacing: "2px" }}>
        Featured Cars
      </h2>

      {/* 🔍 SEARCH + FILTER ROW */}
      <div className="row justify-content-center align-items-center mb-5 g-3">

        {/* SEARCH BAR */}
        <div className="col-12 col-md-5">
          <input
            type="text"
            className="form-control search-input"
            placeholder="🔍 Search cars..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* FILTER DROPDOWN */}
        <div className="col-12 col-md-3">
          <select
            className="form-select filter-select"
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
          >
            <option value="">Filter By</option>
            <option value="brand">Brand</option>
            <option value="model">Model</option>
            <option value="price">Price</option>
          </select>
        </div>

      </div>

      {/* 🚗 CAR GRID */}
      <div className="row g-4">
        {filteredCars.length > 0 ? (
          filteredCars.map((car) => (
            <div className="col-md-4" key={car.id}>
              <div className="card custom-card h-100 shadow">

                <img
                  src={car.image}
                  className="card-img-top"
                  alt={car.model}
                  style={{
                    height: "220px",
                    objectFit: "cover",
                    borderTopLeftRadius: "12px",
                    borderTopRightRadius: "12px"
                  }}
                />

                <div className="card-body">
                  <h5 className="fw-bold">{car.brand} - {car.model}</h5>

                  <p className="mb-1"><strong>Price:</strong> ₹{car.price}</p>
                  <p className="mb-1"><strong>Fuel:</strong> {car.fuel}</p>

                  <p className={`fw-bold ${car.status === "In Stock" ? "text-success" : "text-danger"}`}>
                    {car.status}
                  </p>

                  <Link to={`/details/${car.id}`} className="btn view-btn">
                    View Details
                  </Link>
                </div>

              </div>
            </div>
          ))
        ) : (
          <h4 className="text-center text-muted">No cars found 🚫</h4>
        )}
      </div>

      {/* 🎨 HOME PAGE STYLING */}
      <style>{`
        body {
          background-image: url("https://www.hdwallpapers.in/thumbs/2020/light_gray_4k_hd_gray-t2.jpg");
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        .custom-card {
          background-image: url("http://www.solidbackgrounds.com/images/2880x1800/2880x1800-light-gray-solid-color-background.jpg");
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.3);
        }

        .search-input {
          padding: 12px;
          font-size: 1rem;
          border-radius: 12px;
        }

        .filter-select {
          padding: 10px;
          border-radius: 10px;
          font-weight: 500;
        }

        .view-btn {
          background-color: #064e3b;
          color: white;
          font-weight: 600;
          border-radius: 10px;
          padding: 6px 0;
          display: block;
          margin: 15px auto 0;
          width: 50%;
        }

        .view-btn:hover {
          background-color: #043b2c;
        }
      `}</style>

    </div>
  );
}

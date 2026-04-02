import { useEffect, useState } from "react";
import { db } from "../config/firebase";
import { collection, getDocs } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";
import { getAuth, onAuthStateChanged } from "firebase/auth";

export default function Home() {

  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");

  // 🔐 AUTH STATES
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const navigate = useNavigate();
  const auth = getAuth();

  /* ========================
     FETCH AUTH STATE
     ======================== */
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (u) {
        const token = await u.getIdTokenResult();
        setUser(u);
        setIsAdmin(!!token.claims.admin);
      } else {
        setUser(null);
        setIsAdmin(false);
      }
    });
    return () => unsub();
  }, [auth]);

  /* ========================
     FETCH CARS
     ======================== */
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

  // 🔍 GLOBAL SEARCH
  const filteredCars = cars.filter(car => {
    if (!search) return true;
    const value = search.toLowerCase();

    return (
      car.brand?.toLowerCase().includes(value) ||
      car.model?.toLowerCase().includes(value) ||
      String(car.price).includes(value) ||
      car.fuel?.toLowerCase().includes(value) ||
      car.status?.toLowerCase().includes(value)
    );
  });

  const scrollToInventory = () => {
    document.getElementById("inventory-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ==================== HERO SECTION ==================== */}
      <section className="hero-section">
        <div className="hero-overlay">
          <div className="container">
            <div className="hero-content">
              <span className="hero-badge">PREMIUM LUXURY CARS</span>
              <h1 className="hero-title">
                Experience Excellence.<br />
                <span className="hero-highlight">Drive Luxury.</span>
              </h1>
              <p className="hero-subtitle">
                Discover the world's finest automobiles — handpicked for connoisseurs who settle for nothing but the extraordinary.
              </p>
              <div className="hero-actions">
                <button className="btn hero-btn-primary" onClick={scrollToInventory}>
                  <i className="fas fa-car me-2"></i>Browse Inventory
                </button>
                <Link to="/contact" className="btn hero-btn-secondary">
                  <i className="fas fa-phone me-2"></i>Contact Us
                </Link>
              </div>
              <div className="hero-stats">
                <div className="hero-stat">
                  <span className="stat-number">150+</span>
                  <span className="stat-label">Luxury Cars</span>
                </div>
                <div className="hero-stat">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Premium Brands</span>
                </div>
                <div className="hero-stat">
                  <span className="stat-number">10K+</span>
                  <span className="stat-label">Happy Clients</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== WHY CHOOSE US ==================== */}
      <section className="why-section">
        <div className="container">
          <h2 className="section-title text-center">
            Why Choose <span className="text-gold">LuxDrive</span>
          </h2>
          <p className="section-subtitle text-center">
            We deliver an unmatched luxury car buying experience
          </p>
          <div className="row g-4 mt-3">
            <div className="col-12 col-md-4">
              <div className="why-card">
                <div className="why-icon">
                  <i className="fas fa-gem"></i>
                </div>
                <h5>Premium Selection</h5>
                <p>Curated collection of the world's finest automobiles, from timeless classics to cutting-edge supercars.</p>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="why-card">
                <div className="why-icon">
                  <i className="fas fa-headset"></i>
                </div>
                <h5>Expert Support</h5>
                <p>24/7 dedicated concierge service. Our experts guide you through every step of your luxury purchase.</p>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="why-card">
                <div className="why-icon">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <h5>Verified Quality</h5>
                <p>Every vehicle undergoes a rigorous 150-point inspection. Drive with confidence and peace of mind.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BRAND SHOWCASE ==================== */}
      <section className="brands-section">
        <div className="container">
          <h2 className="section-title text-center">
            Explore <span className="text-gold">Top Brands</span>
          </h2>
          <p className="section-subtitle text-center mb-4">
            Handpicked luxury from the world's most iconic marques
          </p>
          <div className="brands-grid">
            {[
              { name: "Audi", logo: "https://www.carlogos.org/car-logos/audi-logo-2016.png" },
              { name: "BMW", logo: "https://www.carlogos.org/car-logos/bmw-logo-2020.png" },
              { name: "Mercedes", logo: "https://www.carlogos.org/car-logos/mercedes-benz-logo-2011.png" },
              { name: "Porsche", logo: "https://www.carlogos.org/car-logos/porsche-logo-2014.png" },
              { name: "Lamborghini", logo: "https://www.carlogos.org/car-logos/lamborghini-logo-1998.png" },
              { name: "Ferrari", logo: "https://www.carlogos.org/car-logos/ferrari-logo-750.png" },
              { name: "Rolls-Royce", logo: "https://www.carlogos.org/car-logos/rolls-royce-logo.png" },
              { name: "Land Rover", logo: "https://www.carlogos.org/car-logos/land-rover-logo.png" },
            ].map((brand, i) => (
              <Link to={`/models/${brand.name}`} key={i} className="brand-card">
                <img src={brand.logo} alt={brand.name} className="brand-logo" />
                <span className="brand-name">{brand.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== INVENTORY SECTION ==================== */}
      <section className="inventory-section" id="inventory-section">
        <div className="container">
          <h2 className="section-title text-center">
            Featured <span className="text-gold">Inventory</span>
          </h2>
          <p className="section-subtitle text-center">
            Browse our exclusive collection of luxury vehicles
          </p>

          {/* 🔍 SEARCH BAR */}
          <div className="row justify-content-center mb-5 mt-4">
            <div className="col-12 col-md-6 col-lg-5">
              <div className="search-wrapper">
                <i className="fas fa-search search-icon"></i>
                <input
                  type="text"
                  className="form-control search-input"
                  placeholder="Search by brand, model, price, fuel..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* 🚗 CAR GRID */}
          <div className="row g-4">
            {filteredCars.length > 0 ? (
              filteredCars.map((car) => (
                <div className="col-12 col-sm-6 col-lg-4" key={car.id}>
                  <div className="card custom-card h-100">

                    <div className="card-img-wrapper">
                      {car.status === "In Stock" && (
                        <span className="car-badge badge-stock">
                          <i className="fas fa-check-circle me-1"></i>In Stock
                        </span>
                      )}
                      {car.status !== "In Stock" && (
                        <span className="car-badge badge-sold">
                          <i className="fas fa-times-circle me-1"></i>Sold Out
                        </span>
                      )}
                      <img
                        src={car.image}
                        className="card-img-top car-img-zoom"
                        alt={car.model}
                      />
                    </div>

                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title fw-bold">{car.brand} - {car.model}</h5>

                      <div className="car-specs">
                        <div className="spec-item">
                          <i className="fas fa-tag"></i>
                          <span>₹{car.price}</span>
                        </div>
                        <div className="spec-item">
                          <i className="fas fa-gas-pump"></i>
                          <span>{car.fuel || "N/A"}</span>
                        </div>
                      </div>

                      <div className="mt-auto">
                        {/* 🔐 ROLE-BASED ACCESS */}
                        {user && !isAdmin ? (
                          <Link to={`/details/${car.id}`} className="btn view-btn w-100">
                            <i className="fas fa-eye me-2"></i>View Details
                          </Link>
                        ) : (
                          <button
                            className="btn view-btn w-100"
                            disabled
                            title={!user ? "Login required" : "Admin access restricted"}
                            style={{ cursor: "not-allowed", opacity: 0.85 }}
                            onClick={() => {
                              if (!user) navigate("/login");
                            }}
                          >
                            <i className="fas fa-eye me-2"></i>View Details
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <i className="fas fa-search fa-3x text-muted mb-3 d-block"></i>
                <h4 className="text-muted">No cars found</h4>
                <p className="text-muted">Try a different search term</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ==================== TESTIMONIALS ==================== */}
      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title text-center">
            Voice of Our <span className="text-gold">Clients</span>
          </h2>
          <p className="section-subtitle text-center mb-4">
            Hear from those who've experienced the LuxDrive difference
          </p>
          <div className="row g-4">
            {[
              { name: "Rajesh Sharma", city: "Mumbai", text: "LuxDrive made buying my first Porsche an unforgettable experience. The team was professional and the process was seamless.", rating: 5 },
              { name: "Priya Menon", city: "Bangalore", text: "Exceptional service! They helped me find the perfect Mercedes. The 150-point inspection gave me complete confidence.", rating: 5 },
              { name: "Arjun Patel", city: "Delhi", text: "From test drive to delivery, everything was top-notch. LuxDrive truly understands luxury. Highly recommended!", rating: 5 },
            ].map((t, i) => (
              <div className="col-12 col-md-4" key={i}>
                <div className="testimonial-card">
                  <div className="testimonial-stars">
                    {[...Array(t.rating)].map((_, j) => (
                      <i className="fas fa-star" key={j}></i>
                    ))}
                  </div>
                  <p className="testimonial-text">"{t.text}"</p>
                  <div className="testimonial-author">
                    <div className="author-avatar">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <strong>{t.name}</strong>
                      <small className="d-block text-muted">{t.city}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA BANNER ==================== */}
      <section className="cta-section">
        <div className="container text-center">
          <h2 className="cta-title">Ready to Find Your Dream Car?</h2>
          <p className="cta-subtitle">Join thousands of happy customers who chose LuxDrive</p>
          <div className="cta-actions">
            <Link to="/register-user" className="btn hero-btn-primary me-3">
              <i className="fas fa-user-plus me-2"></i>Register Now
            </Link>
            <Link to="/support" className="btn hero-btn-secondary">
              <i className="fas fa-question-circle me-2"></i>Get Support
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="site-footer">
        <div className="container">
          <div className="row g-4">
            <div className="col-12 col-md-4">
              <h5 className="footer-brand">
                <img src="https://www.pngmart.com/files/22/Car-Logo-PNG-HD-Isolated.png" alt="logo" width="40" className="me-2" />
                LUXDRIVE
              </h5>
              <p className="footer-desc">
                India's most trusted luxury car dealership. We bring you the finest automobiles with unmatched service and support.
              </p>
              <div className="footer-socials">
                <a href="#"><i className="fab fa-facebook-f"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-youtube"></i></a>
              </div>
            </div>
            <div className="col-6 col-md-2">
              <h6 className="footer-heading">Quick Links</h6>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/register-user">Register</Link></li>
                <li><Link to="/support">Support</Link></li>
              </ul>
            </div>
            <div className="col-6 col-md-3">
              <h6 className="footer-heading">Popular Brands</h6>
              <ul className="footer-links">
                <li><Link to="/models/Audi">Audi</Link></li>
                <li><Link to="/models/BMW">BMW</Link></li>
                <li><Link to="/models/Mercedes">Mercedes</Link></li>
                <li><Link to="/models/Porsche">Porsche</Link></li>
              </ul>
            </div>
            <div className="col-12 col-md-3">
              <h6 className="footer-heading">Contact Info</h6>
              <ul className="footer-contact">
                <li><i className="fas fa-map-marker-alt me-2"></i>Vijayawada, India</li>
                <li><i className="fas fa-phone me-2"></i>+91 1234567890</li>
                <li><i className="fas fa-envelope me-2"></i>info@luxdrive.in</li>
              </ul>
              <div className="newsletter mt-3">
                <h6 className="footer-heading">Newsletter</h6>
                <div className="input-group">
                  <input type="email" className="form-control" placeholder="Your email" />
                  <button className="btn btn-gold">
                    <i className="fas fa-paper-plane"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <hr className="footer-divider" />
          <p className="footer-copyright text-center">
            © 2026 LuxDrive. All Rights Reserved. | Designed with passion for Luxury Enthusiasts
          </p>
        </div>
      </footer>

      {/* ==================== ALL STYLING ==================== */}
      <style>{`
        /* ===== GOOGLE FONT ===== */
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;600;700;800&display=swap');

        /* ===== GLOBAL ===== */
        body {
          font-family: 'Inter', sans-serif;
          background: #0f0f0f;
          color: #e0e0e0;
          margin: 0;
          overflow-x: hidden;
        }

        .text-gold { color: #c5a059; }
        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: 2.2rem;
          font-weight: 800;
          color: #fff;
          margin-bottom: 5px;
        }
        .section-subtitle {
          color: #999;
          font-size: 1rem;
          margin-bottom: 10px;
        }

        /* ===== HERO ===== */
        .hero-section {
          background: url('/hero-bg.png') center/cover no-repeat;
          min-height: 92vh;
          position: relative;
        }
        .hero-overlay {
          background: linear-gradient(135deg, rgba(0,0,0,0.82) 40%, rgba(6,78,59,0.55) 100%);
          min-height: 92vh;
          display: flex;
          align-items: center;
        }
        .hero-content {
          max-width: 650px;
          padding: 40px 0;
        }
        .hero-badge {
          display: inline-block;
          background: linear-gradient(90deg, #c5a059, #e8c97a);
          color: #1a1a1a;
          padding: 6px 20px;
          border-radius: 30px;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 2px;
          margin-bottom: 20px;
        }
        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: 3.2rem;
          font-weight: 800;
          color: #fff;
          line-height: 1.2;
          margin-bottom: 18px;
        }
        .hero-highlight {
          color: #c5a059;
        }
        .hero-subtitle {
          color: #bbb;
          font-size: 1.05rem;
          line-height: 1.7;
          margin-bottom: 30px;
          max-width: 520px;
        }
        .hero-actions {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
          margin-bottom: 40px;
        }
        .hero-btn-primary {
          background: linear-gradient(135deg, #064e3b, #0b7a5e);
          color: white;
          padding: 12px 32px;
          border-radius: 50px;
          font-weight: 600;
          font-size: 0.95rem;
          border: none;
          transition: all 0.3s ease;
        }
        .hero-btn-primary:hover {
          background: linear-gradient(135deg, #0b7a5e, #064e3b);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(6,78,59,0.4);
          color: white;
        }
        .hero-btn-secondary {
          background: transparent;
          color: #c5a059;
          padding: 12px 32px;
          border-radius: 50px;
          font-weight: 600;
          font-size: 0.95rem;
          border: 2px solid #c5a059;
          transition: all 0.3s ease;
        }
        .hero-btn-secondary:hover {
          background: #c5a059;
          color: #1a1a1a;
          transform: translateY(-2px);
        }
        .hero-stats {
          display: flex;
          gap: 40px;
          flex-wrap: wrap;
        }
        .hero-stat {
          display: flex;
          flex-direction: column;
        }
        .stat-number {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          font-weight: 800;
          color: #c5a059;
        }
        .stat-label {
          color: #999;
          font-size: 0.85rem;
          letter-spacing: 1px;
        }

        /* ===== WHY CHOOSE US ===== */
        .why-section {
          padding: 80px 0;
          background: #141414;
        }
        .why-card {
          background: linear-gradient(145deg, #1e1e1e, #252525);
          border: 1px solid #2a2a2a;
          border-radius: 16px;
          padding: 35px 25px;
          text-align: center;
          transition: all 0.4s ease;
          height: 100%;
        }
        .why-card:hover {
          transform: translateY(-8px);
          border-color: #c5a059;
          box-shadow: 0 12px 35px rgba(197,160,89,0.15);
        }
        .why-icon {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, #064e3b, #0b7a5e);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          font-size: 1.5rem;
          color: #fff;
        }
        .why-card h5 {
          color: #fff;
          font-weight: 700;
          margin-bottom: 10px;
        }
        .why-card p {
          color: #999;
          font-size: 0.9rem;
          line-height: 1.6;
        }

        /* ===== BRANDS ===== */
        .brands-section {
          padding: 70px 0;
          background: #0f0f0f;
        }
        .brands-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-top: 20px;
        }
        .brand-card {
          background: linear-gradient(145deg, #1a1a1a, #222);
          border: 1px solid #2a2a2a;
          border-radius: 14px;
          padding: 25px 15px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .brand-card:hover {
          border-color: #c5a059;
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(197,160,89,0.12);
        }
        .brand-logo {
          width: 70px;
          height: 70px;
          object-fit: contain;
          margin-bottom: 12px;
          filter: brightness(0) invert(1);
          transition: filter 0.3s ease;
        }
        .brand-card:hover .brand-logo {
          filter: none;
        }
        .brand-name {
          color: #ccc;
          font-weight: 600;
          font-size: 0.85rem;
          letter-spacing: 1px;
        }

        /* ===== INVENTORY ===== */
        .inventory-section {
          padding: 80px 0;
          background: #141414;
        }
        .search-wrapper {
          position: relative;
        }
        .search-icon {
          position: absolute;
          left: 18px;
          top: 50%;
          transform: translateY(-50%);
          color: #888;
          font-size: 0.95rem;
          z-index: 2;
        }
        .search-input {
          padding: 14px 14px 14px 48px;
          font-size: 0.95rem;
          border-radius: 50px;
          border: 2px solid #2a2a2a;
          background: #1e1e1e;
          color: #fff;
          transition: all 0.3s ease;
        }
        .search-input:focus {
          border-color: #c5a059;
          box-shadow: 0 0 15px rgba(197,160,89,0.15);
          background: #1e1e1e;
          color: #fff;
        }
        .search-input::placeholder {
          color: #666;
        }

        /* ===== CAR CARDS ===== */
        .custom-card {
          background: linear-gradient(145deg, #1e1e1e, #252525);
          border: 1px solid #2a2a2a;
          border-radius: 16px;
          overflow: hidden;
          transition: all 0.4s ease;
        }
        .custom-card:hover {
          border-color: #c5a059;
          transform: translateY(-6px);
          box-shadow: 0 15px 40px rgba(197,160,89,0.12);
        }
        .card-img-wrapper {
          position: relative;
          overflow: hidden;
          height: 220px;
        }
        .car-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          z-index: 2;
          padding: 5px 14px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.5px;
        }
        .badge-stock {
          background: linear-gradient(90deg, #064e3b, #0b7a5e);
          color: #fff;
        }
        .badge-sold {
          background: linear-gradient(90deg, #7e1e1e, #b22222);
          color: #fff;
        }
        .car-img-zoom {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .custom-card:hover .car-img-zoom {
          transform: scale(1.08);
        }
        .card-body {
          padding: 20px;
        }
        .card-title {
          color: #fff;
          font-size: 1.05rem;
          margin-bottom: 12px;
        }
        .car-specs {
          display: flex;
          gap: 18px;
          margin-bottom: 15px;
        }
        .spec-item {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #999;
          font-size: 0.85rem;
        }
        .spec-item i {
          color: #c5a059;
          font-size: 0.8rem;
        }
        .view-btn {
          background: linear-gradient(135deg, #064e3b, #0b7a5e);
          color: white;
          font-weight: 600;
          border-radius: 10px;
          padding: 10px 0;
          border: none;
          transition: all 0.3s ease;
          font-size: 0.9rem;
        }
        .view-btn:hover {
          background: linear-gradient(135deg, #0b7a5e, #064e3b);
          box-shadow: 0 5px 15px rgba(6,78,59,0.3);
          color: white;
        }

        /* ===== TESTIMONIALS ===== */
        .testimonials-section {
          padding: 80px 0;
          background: #0f0f0f;
        }
        .testimonial-card {
          background: linear-gradient(145deg, #1e1e1e, #252525);
          border: 1px solid #2a2a2a;
          border-radius: 16px;
          padding: 30px;
          height: 100%;
          transition: all 0.3s ease;
        }
        .testimonial-card:hover {
          border-color: #c5a059;
          transform: translateY(-4px);
        }
        .testimonial-stars {
          margin-bottom: 15px;
        }
        .testimonial-stars i {
          color: #c5a059;
          margin-right: 3px;
          font-size: 0.9rem;
        }
        .testimonial-text {
          color: #bbb;
          font-style: italic;
          line-height: 1.7;
          margin-bottom: 20px;
          font-size: 0.92rem;
        }
        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .author-avatar {
          width: 45px;
          height: 45px;
          background: linear-gradient(135deg, #c5a059, #e8c97a);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #1a1a1a;
          font-weight: 800;
          font-size: 1.1rem;
        }
        .testimonial-author strong {
          color: #fff;
          font-size: 0.9rem;
        }

        /* ===== CTA ===== */
        .cta-section {
          padding: 70px 0;
          background: linear-gradient(135deg, #064e3b 0%, #0b7a5e 50%, #064e3b 100%);
        }
        .cta-title {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          font-weight: 800;
          color: #fff;
          margin-bottom: 10px;
        }
        .cta-subtitle {
          color: rgba(255,255,255,0.7);
          font-size: 1rem;
          margin-bottom: 30px;
        }
        .cta-actions {
          display: flex;
          justify-content: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        /* ===== FOOTER ===== */
        .site-footer {
          padding: 60px 0 20px;
          background: #0a0a0a;
        }
        .footer-brand {
          color: #fff;
          font-weight: 900;
          letter-spacing: 2px;
          font-size: 1.2rem;
          display: flex;
          align-items: center;
          margin-bottom: 15px;
        }
        .footer-desc {
          color: #888;
          font-size: 0.85rem;
          line-height: 1.7;
          margin-bottom: 20px;
        }
        .footer-socials {
          display: flex;
          gap: 12px;
        }
        .footer-socials a {
          width: 38px;
          height: 38px;
          background: #1e1e1e;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ccc;
          transition: all 0.3s ease;
          text-decoration: none;
        }
        .footer-socials a:hover {
          background: #c5a059;
          color: #1a1a1a;
        }
        .footer-heading {
          color: #c5a059;
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 15px;
        }
        .footer-links {
          list-style: none;
          padding: 0;
        }
        .footer-links li {
          margin-bottom: 10px;
        }
        .footer-links a {
          color: #888;
          text-decoration: none;
          font-size: 0.85rem;
          transition: color 0.3s ease;
        }
        .footer-links a:hover {
          color: #c5a059;
        }
        .footer-contact {
          list-style: none;
          padding: 0;
        }
        .footer-contact li {
          color: #888;
          font-size: 0.85rem;
          margin-bottom: 10px;
        }
        .footer-contact i {
          color: #c5a059;
        }
        .newsletter .form-control {
          background: #1e1e1e;
          border: 1px solid #2a2a2a;
          color: #fff;
          font-size: 0.85rem;
        }
        .newsletter .form-control::placeholder {
          color: #666;
        }
        .btn-gold {
          background: #c5a059;
          color: #1a1a1a;
          font-weight: 700;
        }
        .btn-gold:hover {
          background: #e8c97a;
          color: #1a1a1a;
        }
        .footer-divider {
          border-color: #2a2a2a;
          margin: 30px 0 15px;
        }
        .footer-copyright {
          color: #555;
          font-size: 0.8rem;
        }

        /* ================ RESPONSIVE ================= */
        @media (max-width: 991px) {
          .hero-title { font-size: 2.5rem; }
          .section-title { font-size: 1.8rem; }
          .brands-grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (max-width: 767px) {
          .hero-section { min-height: 80vh; }
          .hero-overlay { min-height: 80vh; }
          .hero-title { font-size: 2rem; }
          .hero-subtitle { font-size: 0.95rem; }
          .hero-stats { gap: 25px; }
          .stat-number { font-size: 1.5rem; }
          .hero-content { padding: 30px 15px; }
          .section-title { font-size: 1.6rem; }
          .brands-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
          .brand-logo { width: 50px; height: 50px; }
          .cta-title { font-size: 1.5rem; }
          .why-section, .inventory-section, .testimonials-section { padding: 50px 0; }
        }

        @media (max-width: 480px) {
          .hero-title { font-size: 1.6rem; }
          .hero-btn-primary, .hero-btn-secondary { padding: 10px 22px; font-size: 0.85rem; }
          .hero-stats { gap: 20px; }
          .stat-number { font-size: 1.3rem; }
          .brands-grid { grid-template-columns: repeat(2, 1fr); }
          .section-title { font-size: 1.4rem; }
        }
      `}</style>
    </>
  );
}

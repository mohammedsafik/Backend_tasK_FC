import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const LandingPage = () => {
  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold fs-3 text-uppercase" href="#">
            <span className="text-primary">Quick</span>Commerce
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="flex-grow-1 d-flex align-items-center text-center text-white"
        style={{
          background:
            "linear-gradient(135deg, #0d6efd 0%, #0a58ca 50%, #031633 100%)",
          paddingTop: "80px",
        }}
      >
        <div className="container py-5">
          <h1 className="display-3 fw-bold mb-3">
            Shop Smarter with{" "}
            <span className="text-warning">QuickCommerce</span>
          </h1>
          <p className="lead mb-4 text-light opacity-75 mx-auto" style={{ maxWidth: "650px" }}>
            Discover top-quality products, exclusive deals, and fast delivery —
            all in one seamless experience designed for you.
          </p>
          <div>
            <Link
              to="/signin"
              className="btn btn-outline-light btn-lg me-3 px-4 py-2 fw-semibold shadow-sm"
              style={{ borderRadius: "30px", transition: "0.3s" }}
              onMouseOver={(e) => (e.target.style.background = "#fff")}
              onMouseOut={(e) => (e.target.style.background = "transparent")}
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="btn btn-warning btn-lg px-4 py-2 fw-semibold shadow-sm"
              style={{ borderRadius: "30px", color: "#000", transition: "0.3s" }}
              onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
              onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-3">Why Choose QuickCommerce?</h2>
          <p className="text-muted">
            We bring you convenience, trust, and quality — all in one place.
          </p>
        </div>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card border-0 shadow-lg text-center p-4 h-100 hover-effect">
              <i className="bi bi-bag-check-fill text-primary fs-1 mb-3"></i>
              <h5 className="fw-bold">Vast Product Range</h5>
              <p className="text-muted">
                Choose from thousands of categories — everything you need, anytime you need it.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-lg text-center p-4 h-100 hover-effect">
              <i className="bi bi-truck text-primary fs-1 mb-3"></i>
              <h5 className="fw-bold">Lightning Fast Delivery</h5>
              <p className="text-muted">
                Experience next-day delivery with real-time tracking and updates.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-lg text-center p-4 h-100 hover-effect">
              <i className="bi bi-shield-check text-primary fs-1 mb-3"></i>
              <h5 className="fw-bold">Secure & Trusted</h5>
              <p className="text-muted">
                100% secure payments and verified sellers for a worry-free experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section
        className="text-center text-white py-5"
        style={{
          background:
            "linear-gradient(135deg, #031633 0%, #0a58ca 70%, #0d6efd 100%)",
        }}
      >
        <div className="container">
          <h2 className="fw-bold mb-3">Start Shopping with Confidence</h2>
          <p className="mb-4 opacity-75">
            Join thousands of happy customers — sign up now and get started!
          </p>
          <Link
            to="/signup"
            className="btn btn-warning btn-lg px-5 py-2 fw-semibold"
            style={{ borderRadius: "30px", color: "#000" }}
          >
            Create Your Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3 mt-auto">
        <p className="mb-0">
          © {new Date().getFullYear()} QuickCommerce. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;

// import { useNavigate } from "react-router-dom";
// import { useState } from "react";

// function Navbar() {
//   const navigate = useNavigate();
//   const [searchTerm, setSearchTerm] = useState("");

//   const handleSignOut = () => {
//     localStorage.removeItem("token");
//     window.location.href = "/QuickCommerce";
//     navigate("/QuickCommerce");
//   };


//   const haALL = () => {
//     navigate("/all-products");
//   }

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (searchTerm.trim()) {
//       navigate(`/search/${searchTerm.trim()}`);
//       setSearchTerm("");
//     }
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
//       <a className="navbar-brand fw-bold text-white" href="/QuickCommerce">
//         QuickCommerce
//       </a>

//       <div className="collapse navbar-collapse">
//         <form className="d-flex mx-auto" style={{ width: "50%" }} onSubmit={handleSearch}>
//           <input
//             className="form-control me-2"
//             type="search"
//             placeholder="Search products..."
//             aria-label="Search"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//           <button className="btn btn-outline-light" type="submit">
//             Search
//           </button>
//         </form>

//         <ul className="navbar-nav ms-auto">
//           <li className="nav-item">
//             <button className="btn btn-outline-light" type="submit" onClick={haALL}>All products</button>
//           </li>
//           <li className="nav-item">
//             <button className="btn btn-danger ms-3" onClick={handleSignOut}>
//               Sign Out
//             </button>
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function Navbar() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

 const handleSignOut = () => {
  localStorage.removeItem("token");
  
  navigate("/"); // ✅ This will go to Landing Page at /QuickCommerce
  window.location.reload();
};

  const handleAll = () => {
    navigate("/all-products");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search/${searchTerm.trim()}`);
      setSearchTerm("");
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector("nav");
      if (window.scrollY > 30) {
        nav.style.background = "rgba(255, 255, 255, 0.95)";
        nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
      } else {
        nav.style.background = "rgba(255, 255, 255, 0.85)";
        nav.style.boxShadow = "none";
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className="navbar navbar-expand-lg navbar-light py-3 shadow-sm fixed-top"
        style={{
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(0, 0, 0, 0.05)",
          fontFamily: "'Poppins', sans-serif",
          transition: "all 0.3s ease-in-out",
        }}
      >
        <div className="container-fluid px-4">
          {/* Logo */}
          <a
            className="navbar-brand fw-bold fs-4 text-primary d-flex align-items-center gap-2"
            href="/QuickCommerce"
            style={{ letterSpacing: "0.5px", textDecoration: "none" }}
          >
            <i className="bi bi-bag-check-fill fs-5 text-primary"></i>
            QuickCommerce
          </a>

          {/* Search */}
          <form
            className="d-flex mx-auto"
            style={{ width: "45%" }}
            onSubmit={handleSearch}
          >
            <input
              className="form-control me-2 shadow-sm"
              type="search"
              placeholder="Search products..."
              aria-label="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                borderRadius: "25px",
                border: "1px solid rgba(0, 0, 0, 0.1)",
                padding: "10px 20px",
                fontSize: "0.95rem",
              }}
            />
            <button
              className="btn btn-primary px-4"
              type="submit"
              style={{
                borderRadius: "25px",
                fontWeight: "500",
              }}
            >
              <i className="bi bi-search"></i>
            </button>
          </form>

          {/* Right Buttons */}
          <ul className="navbar-nav ms-auto d-flex align-items-center">
            <li className="nav-item me-3">
              <button
                className="btn btn-outline-primary px-4 fw-semibold"
                onClick={handleAll}
                style={{
                  borderRadius: "25px",
                  transition: "all 0.3s",
                }}
                onMouseOver={(e) => (e.target.style.background = "#0d6efd")}
                onMouseOut={(e) => (e.target.style.background = "transparent")}
              >
                All Products
              </button>
            </li>

            <li className="nav-item">
              <button
                className="btn btn-danger px-4 fw-semibold"
                onClick={handleSignOut}
                style={{
                  borderRadius: "25px",
                  boxShadow: "0 2px 6px rgba(220,53,69,0.2)",
                  transition: "0.3s",
                }}
                onMouseOver={(e) => (e.target.style.opacity = "0.9")}
                onMouseOut={(e) => (e.target.style.opacity = "1")}
              >
                Sign Out
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Spacer to avoid hero overlap */}
      <div style={{ paddingTop: "90px" }}></div>
    </>
  );
}

export default Navbar;

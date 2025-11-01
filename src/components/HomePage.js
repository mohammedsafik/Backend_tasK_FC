// import React, { useEffect, useState } from "react";
// import Navbar from "./Navbar";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function HomePage() {
//   const [categories, setCategories] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     axios
//       .get("http://localhost:8081/api/categories")
//       .then((res) => setCategories(res.data))
//       .catch((err) => console.error("Error:", err));
//   }, []);

//   return (
//     <>
//       <Navbar />
//       <div className="container mt-5">
//         <h2 className="text-center mb-4">Explore Categories</h2>
//         <div className="row">
//           {categories.map((category) => (
//             <div
//               className="col-md-3 mb-4"
//               key={category.id}
//               onClick={() => navigate(`/category/${category.id}`)}
//               style={{ cursor: "pointer" }}
//             >
//               <div className="card shadow-sm text-center p-3 h-100 category-card">
//                 <h5 className="card-title text-dark fw-semibold">{category.name}</h5>
//                 <p className="text-muted small">{category.description}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// }

// export default HomePage;



import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function HomePage() {
  const [categories, setCategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const categoriesPerPage = 8;
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8081/api/categories")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Error:", err));
  }, []);

  // Pagination logic
  const indexOfLastCategory = currentPage * categoriesPerPage;
  const indexOfFirstCategory = indexOfLastCategory - categoriesPerPage;
  const currentCategories = categories.slice(indexOfFirstCategory, indexOfLastCategory);
  const totalPages = Math.ceil(categories.length / categoriesPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section
        className="text-center py-5 mb-5"
        style={{
          background:
            "linear-gradient(135deg, #007bff 0%, #6610f2 100%)",
            
          color: "white",
          borderRadius: "0 0 40px 40px",
        }}
      >
        <h1 className="fw-bold display-5 mb-3">Shop by Category</h1>
        <p className="lead mb-0">

          Discover products you love from our curated collections
        </p>
      </section>

      {/* Category Grid */}
      <div className="container mb-5" style={{ fontFamily: "'Poppins', sans-serif" }}>
        <div className="row g-4">
          {currentCategories.map((category) => (
            <div
              className="col-lg-3 col-md-4 col-sm-6"
              key={category.id}
              onClick={() => navigate(`/category/${category.id}`)}
              style={{ cursor: "pointer" }}
            >
              <div
                className="card border-0 shadow-lg h-100 category-card"
                style={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  background:
                    "linear-gradient(145deg, rgba(255,255,255,0.8), rgba(245,245,245,0.6))",
                  backdropFilter: "blur(10px)",
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  className="card-body text-center d-flex flex-column justify-content-center"
                  style={{ minHeight: "180px" }}
                >
                  <div
                    className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: "70px",
                      height: "70px",
                      background:
                        "linear-gradient(135deg, #6f42c1, #007bff)",
                      color: "white",
                      fontSize: "1.8rem",
                      fontWeight: "600",
                    }}
                  >
                    {category.name.charAt(0).toUpperCase()}
                  </div>
                  <h5 className="fw-bold text-dark mb-2">{category.name}</h5>
                  <p className="text-muted small mb-0">
                    {category.description || "Explore our best picks"}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav className="mt-5">
            <ul className="pagination justify-content-center">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link border-0 rounded-circle shadow-sm"
                  onClick={() => handlePageChange(currentPage - 1)}
                  style={{
                    width: "40px",
                    height: "40px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  &laquo;
                </button>
              </li>

              {[...Array(totalPages)].map((_, index) => (
                <li
                  key={index}
                  className={`page-item ${
                    currentPage === index + 1 ? "active" : ""
                  }`}
                >
                  <button
                    className="page-link border-0 rounded-circle mx-1 shadow-sm"
                    onClick={() => handlePageChange(index + 1)}
                    style={{
                      width: "40px",
                      height: "40px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {index + 1}
                  </button>
                </li>
              ))}

              <li
                className={`page-item ${
                  currentPage === totalPages ? "disabled" : ""
                }`}
              >
                <button
                  className="page-link border-0 rounded-circle shadow-sm"
                  onClick={() => handlePageChange(currentPage + 1)}
                  style={{
                    width: "40px",
                    height: "40px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  &raquo;
                </button>
              </li>
            </ul>
          </nav>
        )}
      </div>

      {/* CSS for hover effect */}
      <style>
        {`
          .category-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 15px 25px rgba(0,0,0,0.15) !important;
          }
          .pagination .page-item.active .page-link {
            background-color: #007bff;
            color: white;
          }
          .pagination .page-link {
            transition: all 0.3s ease;
          }
          .pagination .page-link:hover {
            background-color: #6f42c1;
            color: white;
          }
        `}
      </style>
    </>
  );
}

export default HomePage;

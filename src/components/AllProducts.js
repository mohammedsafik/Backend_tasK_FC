// import React, { useEffect, useState } from "react";
// import Navbar from "./Navbar";
// import axios from "axios";

// function AllProducts() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [page, setPage] = useState(0);
//   const [totalPages, setTotalPages] = useState(0);

//   // Fetch all products (paginated)
//   useEffect(() => {
//     const fetchAllProducts = async () => {
//       setLoading(true);
//       try {
//         const response = await axios.get(
//           `http://localhost:8081/api/products/all?page=${page}&size=8`
//         );
//         const data = response.data;
//         setProducts(data.content || []);
//         setTotalPages(data.totalPages || 0);
//       } catch (error) {
//         console.error("Error fetching all products:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAllProducts();
//   }, [page]);

//   // Pagination handlers
//   const handleNext = () => {
//     if (page < totalPages - 1) setPage(page + 1);
//   };

//   const handlePrev = () => {
//     if (page > 0) setPage(page - 1);
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="container mt-5">
//         <h3 className="text-center mb-4">All Products</h3>

//         {loading ? (
//           <p className="text-center text-muted">Loading products...</p>
//         ) : products.length === 0 ? (
//           <p className="text-center text-muted">No products found.</p>
//         ) : (
//           <>
//             <div className="row">
//               {products.map((product) => (
//                 <div className="col-md-3 mb-4" key={product.id}>
//                   <div className="card h-100 text-center p-3 shadow-sm">
//                     <img
//                       src={
//                         product.imageUrl ||
//                         "https://via.placeholder.com/200x200?text=Product"
//                       }
//                       className="card-img-top"
//                       alt={product.name}
//                     />
//                     <div className="card-body">
//                       <h6 className="fw-semibold">{product.name}</h6>
//                       <p className="text-muted mb-1">
//                         ₹{product.discountedPrice}{" "}
//                         <span className="text-decoration-line-through text-secondary">
//                           ₹{product.price}
//                         </span>
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Pagination */}
//             <div className="d-flex justify-content-center align-items-center mt-4">
//               <button
//                 className="btn btn-outline-primary me-3"
//                 onClick={handlePrev}
//                 disabled={page === 0}
//               >
//                 ◀ Previous
//               </button>
//               <span className="fw-semibold">
//                 Page {page + 1} of {totalPages}
//               </span>
//               <button
//                 className="btn btn-outline-primary ms-3"
//                 onClick={handleNext}
//                 disabled={page >= totalPages - 1}
//               >
//                 Next ▶
//               </button>
//             </div>
//           </>
//         )}
//       </div>
//     </>
//   );
// }



import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function AllProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  // Fetch all products (paginated)
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `http://localhost:8081/api/products/all?page=${page - 1}&size=8`
        );
        const data = res.data;

        setProducts(data.content || []);
        setTotalPages(data.totalPages || 0);
      } catch (error) {

        
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [page]);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setPage(pageNumber);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <Navbar />
      <div
        className="container py-5"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        {/* Header */}
        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary mb-2">All Products</h2>
          <p className="text-muted">Browse all our available items</p>
          <hr
            style={{
              width: "80px",
              height: "3px",
              backgroundColor: "#0d6efd",
              border: "none",
              margin: "12px auto",
            }}
          />
        </div>

        {/* Product List */}
        {loading ? (
          <p className="text-center text-muted">Loading products...</p>
        ) : products.length === 0 ? (
          <p className="text-center text-muted">No products found.</p>
        ) : (
          <>
            <div className="row justify-content-center">
              {products.map((product) => (
                <div className="col-md-3 col-sm-6 mb-4" key={product.id}>
                  <div
                    className="card border-0 h-100 shadow-sm text-center"
                    style={{
                      borderRadius: "15px",
                      transition: "all 0.3s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "translateY(-5px)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "translateY(0)")
                    }
                  >
                    <img
                      src={
                        product.imageUrl ||
                        "https://via.placeholder.com/250x250?text=Product"
                      }
                      className="card-img-top p-3"
                      alt={product.name}
                      style={{
                        height: "220px",
                        objectFit: "contain",
                        borderRadius: "10px",
                      }}
                    />
                    <div className="card-body">
                      <h6 className="fw-semibold mb-2">{product.name}</h6>
                      <p className="mb-1 text-primary fw-bold">
                        ₹{product.discountedPrice}
                      </p>
                      <p className="text-muted text-decoration-line-through mb-1">
                        ₹{product.price}
                      </p>
                      <p className="text-success fw-semibold mb-0">
                        Available:{" "}
                        {product.quantity > 0
                          ? `${product.quantity} in stock`
                          : "Out of stock"}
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
                  {/* Previous Button */}
                  <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
                    <button
                      className="page-link border-0 rounded-circle shadow-sm"
                      onClick={() => handlePageChange(page - 1)}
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

                  {/* Dynamic Page Numbers */}
                  {(() => {
                    const pageNumbers = [];
                    const startPage = Math.max(1, page - 2);
                    const endPage = Math.min(totalPages, page + 2);

                    // Always show first page
                    if (startPage > 1) {
                      pageNumbers.push(
                        <li
                          key={1}
                          className={`page-item ${page === 1 ? "active" : ""}`}
                        >
                          <button
                            className="page-link border-0 rounded-circle mx-1 shadow-sm"
                            onClick={() => handlePageChange(1)}
                            style={{
                              width: "40px",
                              height: "40px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            1
                          </button>
                        </li>
                      );

                      if (startPage > 2) {
                        pageNumbers.push(
                          <li key="start-ellipsis" className="page-item disabled">
                            <span className="page-link border-0 bg-transparent">
                              ...
                            </span>
                          </li>
                        );
                      }
                    }

                    // Middle Pages
                    for (let i = startPage; i <= endPage; i++) {
                      pageNumbers.push(
                        <li
                          key={i}
                          className={`page-item ${page === i ? "active" : ""}`}
                        >
                          <button
                            className="page-link border-0 rounded-circle mx-1 shadow-sm"
                            onClick={() => handlePageChange(i)}
                            style={{
                              width: "40px",
                              height: "40px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            {i}
                          </button>
                        </li>
                      );
                    }

                    // Always show last page
                    if (endPage < totalPages) {
                      if (endPage < totalPages - 1) {
                        pageNumbers.push(
                          <li key="end-ellipsis" className="page-item disabled">
                            <span className="page-link border-0 bg-transparent">
                              ...
                            </span>
                          </li>
                        );
                      }

                      pageNumbers.push(
                        <li
                          key={totalPages}
                          className={`page-item ${
                            page === totalPages ? "active" : ""
                          }`}
                        >
                          <button
                            className="page-link border-0 rounded-circle mx-1 shadow-sm"
                            onClick={() => handlePageChange(totalPages)}
                            style={{
                              width: "40px",
                              height: "40px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            {totalPages}
                          </button>
                        </li>
                      );
                    }

                    return pageNumbers;
                  })()}

                  {/* Next Button */}
                  <li
                    className={`page-item ${
                      page === totalPages ? "disabled" : ""
                    }`}
                  >
                    <button
                      className="page-link border-0 rounded-circle shadow-sm"
                      onClick={() => handlePageChange(page + 1)}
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
          </>
        )}
      </div>

      {/* Pagination Style */}
      <style>
        {`
          .pagination .page-item.active .page-link {
            background-color: #007bff;
            color: white;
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

export default AllProducts;

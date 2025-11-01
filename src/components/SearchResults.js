// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import Navbar from "./Navbar";

// function SearchResults() {
//   const { keyword } = useParams();
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchResults = async () => {
//       try {
//         const response = await axios.get(
//           `http://localhost:8081/api/products/search-elastic?keyword=${keyword}`
//         );
//         setProducts(response.data);
//       } catch (error) {
//         console.error("Error fetching search results:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchResults();
//   }, [keyword]);

//   return (
//     <>
//       <Navbar />
//       <div className="container mt-4">
//         <h3 className="text-center mb-4">
//           Search Results for “{keyword}”
//         </h3>

//         {loading ? (
//           <p className="text-center">Loading...</p>
//         ) : products.length > 0 ? (
//           <div className="row">
//             {products.map((product) => (
//               <div className="col-md-3 mb-4" key={product.id}>
//                 <div className="card h-100">
//                   <img
//                     src={product.imageUrl}
//                     className="card-img-top"
//                     alt={product.name}
//                   />
//                   <div className="card-body text-center">
//                     <h5>{product.name}</h5>
//                     <p className="text-muted mb-1">
//                         ₹{product.discountedPrice}{" "}
//                         <span className="text-decoration-line-through text-secondary">
//                           ₹{product.price}
//                         </span>
//                       </p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-center">No products found.</p>
//         )}
//       </div>
//     </>
//   );
// }

// export default SearchResults;


import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import "bootstrap/dist/css/bootstrap.min.css";

function SearchResults() {
  const { keyword } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8081/api/products/search-elastic?keyword=${keyword}`
        );
        setProducts(response.data || []);
      } catch (error) {
        console.error("Error fetching search results:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [keyword]);

  return (
    <>
      <Navbar />

      <div
        className="container py-5 position-relative"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        <button
          className="btn btn-outline-danger position-absolute top-0 end-0 mt-3 me-3 fw-bold"
          style={{
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            fontSize: "18px",
            lineHeight: "20px",
          }}
          onClick={() => navigate("/")}
        >
          ×
        </button>

        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary mb-2">
            Search Results for “{keyword}”
          </h2>
          <p className="text-muted">Here are the matching products</p>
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

        {loading ? (
          <p className="text-center text-muted">Loading...</p>
        ) : products.length > 0 ? (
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
                      {product.quantity > 0
                        ? `Available: ${product.quantity} in stock`
                        : "Out of stock"}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center mt-5">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076500.png"
              alt="No results"
              width="150"
              className="mb-3 opacity-75"
            />
            <h5 className="text-muted">No products found for “{keyword}”.</h5>
          </div>
        )}
      </div>
    </>
  );
}

export default SearchResults;

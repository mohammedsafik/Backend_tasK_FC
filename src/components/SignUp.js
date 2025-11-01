// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Link } from "react-router-dom";

// function SignUp() {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//   e.preventDefault();

//   if (formData.password !== formData.confirmPassword) {
//     alert("Passwords do not match!");
//     return;
//   }

//   try {
//     const response = await fetch("http://localhost:8080/api/auth/signup", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(formData),
//     });

//     // Safely read the response
//     const text = await response.text();
//     let data;
//     try {
//       data = JSON.parse(text);
//     } catch {
//       data = text; // fallback to plain text
//     }

//     if (!response.ok) {
//       console.error("Server error:", data);
//       alert("Signup failed: " + data);
//       return;
//     }

//     console.log("Signup successful:", data);
//     alert("Signup successful!");
//     navigate('/signin')// redirect to signin page
//   } catch (error) {
//     console.error("Network error during signup:", error);
//     alert("Signup failed. Please check if backend is running.");
//   }
// };


//   return (
//     <div className="container mt-5">
//       <div className="card shadow p-4 mx-auto" style={{ maxWidth: "400px" }}>
//         <h3 className="text-center mb-4">Sign Up</h3>
//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <input
//               type="text"
//               name="firstName"
//               placeholder="First Name"
//               className="form-control"
//               value={formData.firstName}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <input
//               type="text"
//               name="lastName"
//               placeholder="Last Name"
//               className="form-control"
//               value={formData.lastName}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <input
//               type="email"
//               name="email"
//               placeholder="Email"
//               className="form-control"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <input
//               type="password"
//               name="password"
//               placeholder="Password"
//               className="form-control"
//               value={formData.password}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="mb-3">
//             <input
//               type="password"
//               name="confirmPassword"
//               placeholder="Confirm Password"
//               className="form-control"
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <button type="submit" className="btn btn-primary w-100">
//             Sign Up
//           </button>
//           <div className="text-center mt-3">
//            <Link to="/signin">already account exists?Sign In</Link>

//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default SignUp;

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function SignUp() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  // -----------------------------
  // ✅ VALIDATION LOGIC
  // -----------------------------

  // Simplified Name Validation (only checks for empty field)
  function validateName(value, fieldName) {
    value = value.trim();
    if (value === "") {
      return { valid: false, message: `${fieldName} is required.` };
    }
    return { valid: true, message: "Looks good!" };
  }

  // Email Validation
  function validateEmail(value) {
    value = value.trim();

    if (value === "") return { valid: false, message: "Email is required." };
    if (value.includes(" ")) return { valid: false, message: "Email cannot have spaces." };
    if (!value.includes("@")) return { valid: false, message: "Email must contain '@' symbol." };

    let parts = value.split("@");
    if (parts.length > 2) return { valid: false, message: "Email can only have one '@' symbol." };

    let [beforeAt, afterAt] = parts;
    if (!beforeAt) return { valid: false, message: "Email must have text before '@'." };
    if (!afterAt) return { valid: false, message: "Email must have text after '@' (like gmail.com)." };
    if (!afterAt.includes(".")) return { valid: false, message: "Email domain must contain a dot (like gmail.com)." };

    let domainParts = afterAt.split(".");
    if (!domainParts[0]) return { valid: false, message: "Email must have text before the dot in domain." };
    if (!domainParts[1] || domainParts[1].length < 2)
      return { valid: false, message: "Email must have a valid domain extension (like .com, .org)." };

    return { valid: true, message: "Looks good!" };
  }

  // Password Validation
  function validatePassword(value) {
    if (value === "") return { valid: false, message: "Password is required." };
    if (value.length < 8 || value.length > 15)
      return { valid: false, message: "Password must be between 8 and 15 characters." };
    if (!/[A-Z]/.test(value))
      return { valid: false, message: "Password must contain at least one uppercase letter." };
    if (!/[a-z]/.test(value))
      return { valid: false, message: "Password must contain at least one lowercase letter." };
    if (!/\d/.test(value))
      return { valid: false, message: "Password must contain at least one digit." };
    if (!/[\W_]/.test(value))
      return { valid: false, message: "Password must contain at least one special character." };
    return { valid: true, message: "Looks good!" };
  }

  // Confirm Password Validation
  function validateConfirmPassword(value, password) {
    if (value === "") return { valid: false, message: "Please confirm your password." };
    if (value !== password) return { valid: false, message: "Passwords do not match." };
    return { valid: true, message: "Looks good!" };
  }

  // -----------------------------
  // Handle Change + Live Validation
  // -----------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    let result;

    switch (name) {
      case "firstName":
        result = validateName(value, "First name");
        break;
      case "lastName":
        result = validateName(value, "Last name");
        break;
      case "email":
        result = validateEmail(value);
        break;
      case "password":
        result = validatePassword(value);
        break;
      case "confirmPassword":
        result = validateConfirmPassword(value, formData.password);
        break;
      default:
        result = { valid: true };
    }

    setErrors((prev) => ({
      ...prev,
      [name]: result.valid ? "" : result.message,
    }));
  };

  // -----------------------------
  // Validate Entire Form Before Submit
  // -----------------------------
  const validateForm = () => {
    const validations = {
      firstName: validateName(formData.firstName, "First name"),
      lastName: validateName(formData.lastName, "Last name"),
      email: validateEmail(formData.email),
      password: validatePassword(formData.password),
      confirmPassword: validateConfirmPassword(formData.confirmPassword, formData.password),
    };

    const newErrors = {};
    for (const key in validations) {
      if (!validations[key].valid) newErrors[key] = validations[key].message;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // -----------------------------
  // Handle Form Submit
  // -----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("http://localhost:8080/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const text = await response.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }

      if (!response.ok) {
        alert("Signup failed: " + data);
        setIsSubmitting(false);
        return;
      }

      alert("Signup successful!");
      navigate("/signin");
    } catch (error) {
      alert("Signup failed. Please check if backend is running.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid =
    Object.values(formData).every((v) => v.trim() !== "") &&
    Object.values(errors).every((err) => err === "");

  // -----------------------------
  // JSX
  // -----------------------------
  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100"
      style={{
        background:
          "linear-gradient(135deg, #0d6efd 0%, #0a58ca 50%, #031633 100%)",
      }}
    >
      <div
        className="card shadow-lg border-0 p-4 p-md-4"
        style={{
          maxWidth: "380px",
          width: "100%",
          borderRadius: "18px",
          background: "rgba(255, 255, 255, 0.96)",
          backdropFilter: "blur(6px)",
        }}
      >
        <div className="text-center mb-3">
          <h4 className="fw-bold text-dark mb-1">Create Account</h4>
          <p className="text-muted small mb-0">Join QuickCommerce today!</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="row">
            <div className="col-6 mb-2">
              <input
                type="text"
                name="firstName"
                placeholder="First name"
                className={`form-control form-control-sm py-2 ${
                  errors.firstName ? "is-invalid" : formData.firstName ? "is-valid" : ""
                }`}
                value={formData.firstName}
                onChange={handleChange}
                style={{ borderRadius: "8px", fontSize: "0.9rem" }}
              />
              {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
            </div>

            <div className="col-6 mb-2">
              <input
                type="text"
                name="lastName"
                placeholder="Last name"
                className={`form-control form-control-sm py-2 ${
                  errors.lastName ? "is-invalid" : formData.lastName ? "is-valid" : ""
                }`}
                value={formData.lastName}
                onChange={handleChange}
                style={{ borderRadius: "8px", fontSize: "0.9rem" }}
              />
              {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
            </div>
          </div>

          <div className="mb-2">
            <input
              type="email"
              name="email"
              placeholder="Email address"
              className={`form-control form-control-sm py-2 ${
                errors.email ? "is-invalid" : formData.email ? "is-valid" : ""
              }`}
              value={formData.email}
              onChange={handleChange}
              style={{ borderRadius: "8px", fontSize: "0.9rem" }}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          <div className="mb-2">
            <input
              type="password"
              name="password"
              placeholder="Password"
              className={`form-control form-control-sm py-2 ${
                errors.password ? "is-invalid" : formData.password ? "is-valid" : ""
              }`}
              value={formData.password}
              onChange={handleChange}
              style={{ borderRadius: "8px", fontSize: "0.9rem" }}
            />
            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
          </div>

          <div className="mb-3">
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              className={`form-control form-control-sm py-2 ${
                errors.confirmPassword ? "is-invalid" : formData.confirmPassword ? "is-valid" : ""
              }`}
              value={formData.confirmPassword}
              onChange={handleChange}
              style={{ borderRadius: "8px", fontSize: "0.9rem" }}
            />
            {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
          </div>

          <button
            type="submit"
            disabled={!isFormValid || isSubmitting}
            className="btn btn-primary w-100 fw-semibold shadow-sm"
            style={{
              borderRadius: "8px",
              padding: "0.6rem 0",
              fontSize: "0.95rem",
              transition: "0.3s",
              opacity: !isFormValid || isSubmitting ? 0.7 : 1,
            }}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.03)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            {isSubmitting ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        <div className="text-center mt-3">
          <p className="mb-1 text-muted small">
            Already have an account?{" "}
            <Link to="/signin" className="text-primary fw-semibold text-decoration-none">
              Sign In
            </Link>
          </p>
          <Link to="/" className="text-secondary small text-decoration-none">
            ← Back
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SignUp;

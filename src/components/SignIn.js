import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function SignIn() {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { email, password } = credentials;

  // -----------------------------
  // ✅ EMAIL VALIDATION FUNCTION
  // -----------------------------
  function validateEmail(value) {
    value = value.trim();

    if (value === "") {
      return { valid: false, message: "Email is required." };
    }

    if (value.includes(" ")) {
      return { valid: false, message: "Email cannot have spaces." };
    }

    if (!value.includes("@")) {
      return { valid: false, message: "Email must contain '@' symbol." };
    }

    let parts = value.split("@");
    let beforeAt = parts[0];
    let afterAt = parts[1];

    if (parts.length > 2) {
      return { valid: false, message: "Email can only have one '@' symbol." };
    }

    if (beforeAt === "") {
      return { valid: false, message: "Email must have text before '@'." };
    }

    if (afterAt === "") {
      return {
        valid: false,
        message: "Email must have text after '@' (like gmail.com).",
      };
    }

    if (!afterAt.includes(".")) {
      return {
        valid: false,
        message: "Email domain must contain a dot (like gmail.com).",
      };
    }

    let domainParts = afterAt.split(".");
    let domainName = domainParts[0];
    let domainExt = domainParts[1];

    if (domainName === "") {
      return {
        valid: false,
        message:
          "Email must have text before the dot in domain (like gmail.com).",
      };
    }

    if (domainExt === "" || domainExt.length < 2) {
      return {
        valid: false,
        message: "Email must have a valid domain extension (like .com, .org).",
      };
    }

    return { valid: true, message: "Looks good!" };
  }

  // -----------------------------
  // ✅ PASSWORD VALIDATION FUNCTION
  // -----------------------------
  function validatePassword(value) {
    if (value === "") {
      return { valid: false, message: "Password is required." };
    }

    if (value.length < 8 || value.length > 15) {
      return {
        valid: false,
        message: "Password must be between 8 and 15 characters.",
      };
    }

    if (!/[A-Z]/.test(value)) {
      return {
        valid: false,
        message: "Password must contain at least one uppercase letter.",
      };
    }

    if (!/[a-z]/.test(value)) {
      return {
        valid: false,
        message: "Password must contain at least one lowercase letter.",
      };
    }

    if (!/\d/.test(value)) {
      return {
        valid: false,
        message: "Password must contain at least one digit.",
      };
    }

    if (!/[\W_]/.test(value)) {
      return {
        valid: false,
        message: "Password must contain at least one special character.",
      };
    }

    return { valid: true, message: "Looks good!" };
  }

  // -----------------------------
  // Handle Input Change + Live Validation
  // -----------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });

    let result;
    if (name === "email") result = validateEmail(value);
    if (name === "password") result = validatePassword(value);

    setErrors((prev) => ({
      ...prev,
      [name]: result.valid ? "" : result.message,
    }));
  };

  // -----------------------------
  // Validate All Fields Before Submit
  // -----------------------------
  const validateForm = () => {
    const emailCheck = validateEmail(email);
    const passwordCheck = validatePassword(password);

    const newErrors = {};
    if (!emailCheck.valid) newErrors.email = emailCheck.message;
    if (!passwordCheck.valid) newErrors.password = passwordCheck.message;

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
      const response = await fetch("http://localhost:8080/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        alert("Signin failed: " + errorText);
        setIsSubmitting(false);
        return;
      }

      const data = await response.json();
      localStorage.setItem("token", data.token);

      alert("Signin successful!");
      navigate("/home");
    } catch (error) {
      console.error("Signin error:", error);
      alert("Signin failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid =
    email && password && Object.values(errors).every((e) => e === "");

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
          <h4 className="fw-bold text-dark mb-1">Welcome Back!</h4>
          <p className="text-muted small mb-0">
            Sign in to your QuickCommerce account
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* EMAIL */}
          <div className="mb-2">
            <input
              type="email"
              name="email"
              placeholder="Email address"
              className={`form-control form-control-sm py-2 ${
                errors.email ? "is-invalid" : email ? "is-valid" : ""
              }`}
              value={email}
              onChange={handleChange}
              required
              style={{ borderRadius: "8px", fontSize: "0.9rem" }}
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          {/* PASSWORD */}
          <div className="mb-3">
            <input
              type="password"
              name="password"
              placeholder="Password"
              className={`form-control form-control-sm py-2 ${
                errors.password ? "is-invalid" : password ? "is-valid" : ""
              }`}
              value={password}
              onChange={handleChange}
              required
              style={{ borderRadius: "8px", fontSize: "0.9rem" }}
            />
            {errors.password && (
              <div className="invalid-feedback">{errors.password}</div>
            )}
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
            {isSubmitting ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="text-center mt-3">
          <p className="mb-1 text-muted small">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-primary fw-semibold text-decoration-none"
            >
              Sign Up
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

export default SignIn;


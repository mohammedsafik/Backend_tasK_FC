import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import Home from "./components/HomePage";
import LandingPage from "./components/LandingPage";
import ProtectedRoute from "./components/ProtectedRoute";
import CategoryProducts from "./components/CategoryProducts";
import SearchResults from "./components/SearchResults";
import AllProducts from "./components/AllProducts";

function App() {
  const token = localStorage.getItem("token");
  

  return (
    <Router basename="/QuickCommerce">
      <Routes>
        {/* 🌍 Landing Page or Home based on token */}
        <Route
          path="/"
          element={token ? <Home /> : <LandingPage />}
        />

        {/* 🔐 Sign In / Sign Up — redirect to home if already logged in */}
        <Route
          path="/signin"
          element={token ? <Navigate to="/home" replace /> : <SignIn />}
        />
        <Route
          path="/signup"
          element={token ? <Navigate to="/home" replace /> : <SignUp />}
        />

        {/* 🏠 Protected Home Page */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        {/* 🚫 Fallback — any unknown route */}
        <Route path="*" element={<Navigate to="/" replace />} />
         <Route path="/category/:categoryId" element={<CategoryProducts />} />
         <Route path="/search/:keyword" element={<SearchResults />} />
         <Route path="/all-products" element={<AllProducts />} />

      </Routes>
    </Router>
  );
}

export default App;

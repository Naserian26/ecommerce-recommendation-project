// src/components/Navbar.jsx
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";
import "../styles/Navbar.css";

const Navbar = () => {
  const { cartItems } = useContext(StoreContext);
  const totalItems = Object.values(cartItems).reduce((a, b) => a + b, 0);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">MyShop</Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/recommendations">Recommendations</Link>
          <Link to="/cart">Cart ({totalItems})</Link>
          <Link to="/login">Login</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

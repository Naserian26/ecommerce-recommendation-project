import React, { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";
import { food_list } from "../assets/assets";
import { FaHeart } from "react-icons/fa"; // ✅ Import heart icon
import "../styles/ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart, removeFromCart, cartItems, token } = useContext(StoreContext);

  const product = food_list.find((item) => String(item._id) === id);

  useEffect(() => {
    if (token && product) {
      // Record browsing
      fetch("http://localhost:5000/browse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token.trim()}`,
        },
        body: JSON.stringify({ product_id: product._id }),
      }).catch((err) => console.error("Browse recording failed", err));
    }
  }, [token, product]);

  const handlePreference = (product_id) => {
    if (!token) return alert("Please login first");
    fetch("http://localhost:5000/preference", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token.trim()}`,
      },
      body: JSON.stringify({ product_id }),
    })
      .then(() => alert("Added to your preferences ❤️"))
      .catch((err) => console.error("Preference recording failed", err));
  };

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div className="product-details">
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <h2>{product.name}</h2>
        <p className="price">Price: Ksh {product.price}</p>
        <p className="description">{product.description}</p>
        <p className="category">Category: {product.category}</p>

        <div className="cart-buttons">
          <button onClick={() => removeFromCart(product._id)}>-</button>
          <span>{cartItems[product._id] || 0}</span>
          <button onClick={() => addToCart(product._id)}>+</button>
        </div>

        {/* ✅ Heart Icon for Preference */}
        <div
          className="like-icon"
          onClick={() => handlePreference(product._id)}
          title="Save to Preferences"
        >
          <FaHeart />
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

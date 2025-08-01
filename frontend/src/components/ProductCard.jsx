import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";
import { food_list } from "../assets/assets";
import "../styles/ProductCard.css";

const ProductCard = ({ item }) => {
  const { addToCart, removeFromCart, cartItems } = useContext(StoreContext);

  const localItem = food_list.find(f => f._id === item._id);

  return (
    <Link to={`/product/${item._id}`} className="product-link">
      <div className="product-card">
        <img src={localItem?.image} alt={item.name} />
        <h3>{item.name}</h3>
        <p>Ksh {item.price}</p>
        {localItem?.description && (
          <p className="description">{localItem.description}</p>
        )}
        {localItem?.category && (
          <p className="category">Category: {localItem.category}</p>
        )}
        <div
          className="cart-buttons"
          onClick={(e) => e.preventDefault()} // Prevent click bubble to Link
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              removeFromCart(item._id);
            }}
          >
            -
          </button>
          <span>{cartItems[item._id] || 0}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(item._id);
            }}
          >
            +
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

// src/context/StoreContext.jsx
import React, { createContext, useState } from "react";
import { food_list } from "../assets/assets";

export const StoreContext = createContext();

const StoreProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState({});
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [purchaseCompleted, setPurchaseCompleted] = useState(false);

  // ✅ Login function
  const loginUser = async (email, password) => {
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        return true;
      } else {
        alert(data.error || "Login failed");
        return false;
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Error logging in!");
      return false;
    }
  };

  const addToCart = (id) => {
    setCartItems((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      if (updated[id] > 1) updated[id] -= 1;
      else delete updated[id];
      return updated;
    });
  };

  const clearCart = () => setCartItems({});

  const getTotalCartAmount = () => {
    return food_list.reduce((acc, item) => {
      return acc + (cartItems[item._id] || 0) * item.price;
    }, 0);
  };

  const foods = food_list;

  return (
    <StoreContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        getTotalCartAmount,
        foods,
        token,
        setToken,
        loginUser,
        purchaseCompleted,
        setPurchaseCompleted,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export default StoreProvider;

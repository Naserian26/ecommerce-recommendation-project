import React, { useEffect, useState, useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import "../styles/Recommendations.css";

const Recommendations = () => {
  const { token } = useContext(StoreContext);
  const [recommendations, setRecommendations] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      setError("Please login to see recommendations.");
      return;
    }

    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5000/recommend", {
          headers: { Authorization: `Bearer ${token.trim()}` },
        });
        if (!res.ok) throw new Error("Unauthorized or error occurred");
        const data = await res.json();
        setRecommendations(data);
      } catch (err) {
        console.error(err);
        setError("Error loading recommendations.");
      }
    };

    fetchData();
  }, [token]);

  return (
    <div className="recommendations-page">
      <h1>Recommended for You</h1>
      {error && <p className="error">{error}</p>}
      <div className="products-grid">
        {recommendations.map((item) => (
          <ProductCard key={item._id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Recommendations;

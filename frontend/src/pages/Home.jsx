import React, { useContext, useState, useEffect } from "react";
import { StoreContext } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import "../styles/Home.css";

const Home = () => {
  const { foods } = useContext(StoreContext);
  const [filter, setFilter] = useState("All");
  const [filteredList, setFilteredList] = useState(foods);

  // Filter foods whenever filter changes
  useEffect(() => {
    if (filter === "All") {
      setFilteredList(foods);
    } else {
      setFilteredList(foods.filter((item) => item.category === filter));
    }
  }, [filter, foods]);

  const categories = [
    "All",
    "Salad",
    "Rolls",
    "Deserts",
    "Sandwich",
    "Cake",
    "Pure Veg",
    "Pasta",
    "Noodles",
  ];

  return (
    <div className="home-container">
      <h1>All Products</h1>

      {/* Category Filter Buttons */}
      <div className="category-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            className={filter === cat ? "active" : ""}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="products-grid">
        {filteredList.map((item) => (
          <ProductCard key={item._id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default Home;

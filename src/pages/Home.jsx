// src/pages/Home.jsx
import React, { useEffect, useState, useContext } from "react";
import Header from "../components/Header.jsx";
import Sidebar from "../components/Sidebar.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { DataContext } from "../DataContext.jsx";

export default function Home() {
  const { searchQuery } = useContext(DataContext); // Get search query from context

  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  const categories = ["all", "electronics", "jewelery", "men's clothing", "women's clothing"];

  // Fetch products from API
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch products:", err);
        setLoading(false);
      });
  }, []);

  // Filter by category
  const categoryFiltered = selectedCategory === "all"
    ? products
    : products.filter((p) => p.category === selectedCategory);

  // Filter by search query (case-insensitive)
  const finalFiltered = categoryFiltered.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <Header /> {/* Top navigation with search, login, signup, cart */}

      <div className="main-content" style={{ display: "flex" }}>
        <Sidebar categories={categories} onSelect={setSelectedCategory} /> {/* Left sidebar */}

        <div className="product-grid" style={{ flex: 1, display: "flex", flexWrap: "wrap", gap: "20px", padding: "20px" }}>
          {loading ? (
            <p>Loading products...</p>
          ) : finalFiltered.length === 0 ? (
            <p>No products found.</p>
          ) : (
            finalFiltered.map((product) => <ProductCard key={product.id} product={product} />)
          )}
        </div>
      </div>
    </div>
  );
}

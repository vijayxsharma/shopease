import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} />
        <h4>{product.title.length > 30 ? product.title.slice(0, 30) + "..." : product.title}</h4>
        <p>${product.price}</p>
      </Link>
    </div>
  );
}

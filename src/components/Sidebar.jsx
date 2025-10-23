import React from "react";

export default function Sidebar({ categories, onSelect }) {
  return (
    <aside className="sidebar">
      <h3>Categories</h3>
      <ul>
        {categories.map((cat) => (
          <li key={cat} onClick={() => onSelect(cat)}>
            {cat}
          </li>
        ))}
      </ul>
    </aside>
  );
}

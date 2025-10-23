// src/DataContext.jsx
import React, { createContext, useState, useEffect } from "react";

export const DataContext = createContext();

export function DataProvider({ children }) {
  const [user, setUser] = useState(null); // logged-in user
  const [products, setProducts] = useState([]); // product list
  const [cart, setCart] = useState([]); // cart items
  const [searchQuery, setSearchQuery] = useState(""); // search bar value

  // ✅ Login/Logout (unchanged)
  const loginUser = (name, email) => {
    const loggedInUser = { name, email };
    setUser(loggedInUser);
    localStorage.setItem("loggedUser", JSON.stringify(loggedInUser));
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem("loggedUser");
  };

  // ✅ Keep user logged in after refresh
  useEffect(() => {
    const stored = localStorage.getItem("loggedUser");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  // ✅ Fetch products (unchanged)
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // ✅ Fixed Cart Management (works independently of login/signup)
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        // increase quantity if item already exists
        return prev.map((p) =>
          p.id === item.id
            ? { ...p, quantity: (p.quantity || 1) + 1 }
            : p
        );
      }
      // add new item with default quantity = 1
      return [...prev, { ...item, price: Number(item.price), quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  // ✅ Persist cart in localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // ✅ Provide everything to app
  return (
    <DataContext.Provider
      value={{
        products,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        searchQuery,
        setSearchQuery,
        user,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

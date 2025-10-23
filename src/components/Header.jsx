import React, { useState, useContext, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { DataContext } from "../DataContext.jsx";
import "./Header.css";

export default function Header() {
  const { user, logoutUser, cart, searchQuery, setSearchQuery } =
    useContext(DataContext);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef();

  const toggleAccount = () => setAccountOpen(!accountOpen);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="header">
      <div className="logo">
        <Link to="/">ShopEase</Link>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button>Search</button>
      </div>

      <div className="right-menu">
        {user ? (
          <>
            <span className="welcome-text">Welcome, {user.name}</span>
            <button className="logout-btn" onClick={logoutUser}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="login-link" to="/login">
              Login
            </Link>
            <Link className="signup-link" to="/signup">
              Sign Up
            </Link>
          </>
        )}

        <div className="account-lists" ref={accountRef}>
          <span onClick={toggleAccount}>Accounts & Lists ▼</span>
          {accountOpen && (
            <div className="dropdown">
              <ul>
                <li>
                  <Link to="/orders">Orders</Link>
                </li>
                <li>
                  <Link to="/wishlist">Wishlist</Link>
                </li>
                <li>
                  <Link to="/prime">Prime</Link>
                </li>
              </ul>
            </div>
          )}
        </div>

        <div className="cart">
          <Link to="/cart">Cart ({cart.length})</Link>
        </div>
      </div>
    </header>
  );
}

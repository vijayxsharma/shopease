import React, { useContext } from "react";
import Header from "../components/Header.jsx";
import { DataContext } from "../DataContext.jsx";

export default function Cart() {
  const { cart, removeFromCart } = useContext(DataContext);

  // ✅ Ensure price and quantity are numbers before calculating
  const total = cart.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const qty = Number(item.quantity) || 0;
    return sum + price * qty;
  }, 0);

  return (
    <div>
      <Header />
      <div className="cart-page">
        <h2>Your Cart</h2>

        {cart.length === 0 ? (
          <p>🛒 Cart is empty</p>
        ) : (
          <div>
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div>
                  <h4>{item.title}</h4>
                  <p>Qty: {item.quantity}</p>
                  <p>Price: ${Number(item.price).toFixed(2)}</p>
                  <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
            ))}

            {/* ✅ Total now guaranteed to show correctly */}
            <h3>Total: ${total.toFixed(2)}</h3>

            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
}

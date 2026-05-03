import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import "./CartPage.css";

export default function CartPage() {
  const { cart, updateQty, removeFromCart, cartTotal, user } = useApp();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) { navigate("/login"); return; }
    navigate("/checkout");
  };

  if (cart.length === 0) {
    return (
      <div className="container page empty-cart">
        <div className="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add some products to get started.</p>
        <Link to="/products" className="btn btn-dark" style={{ marginTop: 16 }}>Browse Shop</Link>
      </div>
    );
  }

  return (
    <div className="container page">
      <h1 className="page-title">Your Cart</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item._id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <Link to={`/products/${item._id}`} className="cart-item-name">{item.name}</Link>
                <p className="cart-item-cat">{item.category}</p>
                <p className="cart-item-price">${item.price.toFixed(2)}</p>
              </div>
              <div className="cart-item-controls">
                <div className="qty-selector">
                  <button onClick={() => updateQty(item._id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQty(item._id, item.quantity + 1)}>+</button>
                </div>
                <button className="remove-btn" onClick={() => removeFromCart(item._id)}>✕</button>
              </div>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-rows">
            {cart.map((i) => (
              <div key={i._id} className="summary-row">
                <span>{i.name} × {i.quantity}</span>
                <span>${(i.price * i.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-divider" />
          <div className="summary-total"><span>Total</span><span>${cartTotal.toFixed(2)}</span></div>
          <button className="btn btn-dark btn-full" style={{ marginTop: 20 }} onClick={handleCheckout}>
            {user ? "Proceed to Checkout" : "Login to Checkout"}
          </button>
        </div>
      </div>
    </div>
  );
}

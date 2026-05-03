import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../utils/api.jsx";
import "./OrderSuccessPage.css";

export default function OrderSuccessPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    api.get(`/orders/${id}`).then(({ data }) => setOrder(data));
  }, [id]);

  return (
    <div className="container page success-page">
      <div className="success-icon">✓</div>
      <h1 className="page-title">Order Placed!</h1>
      <p className="page-subtitle">Thank you for your purchase. Your order is being processed.</p>
      {order && (
        <div className="order-card">
          <div className="order-meta">
            <div><span>Order ID</span><strong>#{order._id.slice(-8).toUpperCase()}</strong></div>
            <div><span>Status</span><strong className="status-badge">{order.status}</strong></div>
            <div><span>Total</span><strong>${order.totalPrice.toFixed(2)}</strong></div>
          </div>
          <div className="order-items">
            {order.items.map((item, i) => (
              <div key={i} className="oi-row">
                <img src={item.image} alt={item.name} />
                <span className="oi-name">{item.name}</span>
                <span className="oi-qty">× {item.quantity}</span>
                <span className="oi-price">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="shipping-block">
            <p className="label">Ship to</p>
            <p>{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.address}, {order.shippingAddress.city}</p>
            <p>{order.shippingAddress.postalCode}, {order.shippingAddress.country}</p>
          </div>
        </div>
      )}
      <div className="success-actions">
        <Link to="/orders" className="btn btn-outline">View All Orders</Link>
        <Link to="/products" className="btn btn-dark">Continue Shopping</Link>
      </div>
    </div>
  );
}

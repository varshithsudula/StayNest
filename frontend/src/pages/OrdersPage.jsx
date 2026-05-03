import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api.jsx";
import "./OrdersPage.css";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/orders/mine").then(({ data }) => setOrders(data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container page"><p>Loading orders...</p></div>;

  return (
    <div className="container page">
      <h1 className="page-title">My Orders</h1>
      {orders.length === 0 ? (
        <div className="no-orders">
          <p>You haven't placed any orders yet.</p>
          <Link to="/products" className="btn btn-dark" style={{ marginTop: 16 }}>Start Shopping</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-row">
              <div className="order-row-info">
                <p className="order-id">#{order._id.slice(-8).toUpperCase()}</p>
                <p className="order-date">{new Date(order.createdAt).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })}</p>
              </div>
              <div className="order-row-items">
                {order.items.slice(0, 3).map((item, i) => (
                  <img key={i} src={item.image} alt={item.name} title={item.name} />
                ))}
                {order.items.length > 3 && <span className="more-items">+{order.items.length - 3}</span>}
              </div>
              <div className="order-row-right">
                <span className={`status-tag status-${order.status}`}>{order.status}</span>
                <span className="order-total">${order.totalPrice.toFixed(2)}</span>
                <Link to={`/order-success/${order._id}`} className="btn btn-outline btn-sm">Details</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

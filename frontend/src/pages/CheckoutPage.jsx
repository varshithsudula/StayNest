import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api.jsx";
import { useApp } from "../context/AppContext.jsx";
import "./CheckoutPage.css";

const initialForm = { fullName: "", address: "", city: "", postalCode: "", country: "" };

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    for (const val of Object.values(form)) {
      if (!val.trim()) { setError("Please fill in all fields."); return; }
    }
    try {
      setLoading(true);
      const items = cart.map((i) => ({ productId: i._id, quantity: i.quantity }));
      const { data: order } = await api.post("/orders", { items, shippingAddress: form });
      clearCart();
      navigate(`/order-success/${order._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container page">
      <h1 className="page-title">Checkout</h1>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h3>Shipping Information</h3>
          {error && <div className="alert alert-error">{error}</div>}
          <div className="form-group"><label>Full Name</label><input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Jane Doe" /></div>
          <div className="form-group"><label>Address</label><input name="address" value={form.address} onChange={handleChange} placeholder="123 Main St" /></div>
          <div className="form-row">
            <div className="form-group"><label>City</label><input name="city" value={form.city} onChange={handleChange} placeholder="New York" /></div>
            <div className="form-group"><label>Postal Code</label><input name="postalCode" value={form.postalCode} onChange={handleChange} placeholder="10001" /></div>
          </div>
          <div className="form-group"><label>Country</label><input name="country" value={form.country} onChange={handleChange} placeholder="United States" /></div>
          <div className="payment-notice"><span>💳</span><span>Payment is simulated — no card details required.</span></div>
          <button className="btn btn-dark btn-full" type="submit" disabled={loading}>
            {loading ? "Placing order…" : `Place Order · $${cartTotal.toFixed(2)}`}
          </button>
        </form>
        <div className="checkout-summary">
          <h3>Items ({cart.length})</h3>
          {cart.map((i) => (
            <div key={i._id} className="checkout-item">
              <img src={i.image} alt={i.name} />
              <div><p className="ci-name">{i.name}</p><p className="ci-qty">Qty: {i.quantity}</p></div>
              <span className="ci-price">${(i.price * i.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="checkout-total"><span>Total</span><span>${cartTotal.toFixed(2)}</span></div>
        </div>
      </div>
    </div>
  );
}

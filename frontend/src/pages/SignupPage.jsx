import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/api.jsx";
import { useApp } from "../context/AppContext.jsx";
import "./AuthPage.css";

export default function SignupPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    try {
      setLoading(true);
      const { data } = await api.post("/auth/signup", form);
      login(data);
      navigate("/products");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">◈ ShopLite</div>
        <h2 className="auth-title">Create account</h2>
        <p className="auth-sub">Start shopping today</p>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label>Full Name</label><input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Jane Doe" required /></div>
          <div className="form-group"><label>Email</label><input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required /></div>
          <div className="form-group"><label>Password</label><input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Min. 6 characters" required /></div>
          <button className="btn btn-dark btn-full" type="submit" disabled={loading}>{loading ? "Creating account…" : "Create Account"}</button>
        </form>
        <p className="auth-footer">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}

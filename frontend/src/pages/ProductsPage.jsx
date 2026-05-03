import React, { useState, useEffect } from "react";
import api from "../utils/api.jsx";
import ProductCard from "../components/ProductCard.jsx";
import "./ProductsPage.css";

const CATEGORIES = ["All", "Electronics", "Accessories", "Footwear", "Home", "Sports"];

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const timeout = setTimeout(fetchProducts, 300);
    return () => clearTimeout(timeout);
  }, [search, category]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = { limit: 12 };
      if (search) params.search = search;
      if (category !== "All") params.category = category;
      const { data } = await api.get("/products", { params });
      setProducts(data.products);
    } catch {
      setError("Failed to load products.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container page">
      <div className="shop-header">
        <h1 className="page-title">Shop</h1>
        <input className="search-input" type="search" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <div className="category-bar">
        {CATEGORIES.map((c) => (
          <button key={c} className={`category-chip ${category === c ? "active" : ""}`} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      {error && <div className="alert alert-error">{error}</div>}
      {loading ? (
        <div className="products-loading">
          {[...Array(8)].map((_, i) => <div key={i} className="skeleton-card" />)}
        </div>
      ) : products.length === 0 ? (
        <p className="empty-msg">No products found.</p>
      ) : (
        <div className="products-grid">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}

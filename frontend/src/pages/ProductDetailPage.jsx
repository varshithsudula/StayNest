import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../utils/api.jsx";
import { useApp } from "../context/AppContext.jsx";
import "./ProductDetailPage.css";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useApp();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setProduct(data)).finally(() => setLoading(false));
  }, [id]);

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <div className="container page"><p>Loading...</p></div>;
  if (!product) return <div className="container page"><p>Product not found.</p></div>;

  return (
    <div className="container page">
      <Link to="/products" className="back-link">← Back to shop</Link>
      <div className="detail-layout">
        <div className="detail-image"><img src={product.image} alt={product.name} /></div>
        <div className="detail-info">
          <p className="product-category">{product.category}</p>
          <h1 className="detail-name">{product.name}</h1>
          <div className="rating-row">
            <span className="stars">{"★".repeat(Math.round(product.rating))}{"☆".repeat(5 - Math.round(product.rating))}</span>
            <span className="rating-num">{product.rating.toFixed(1)} ({product.numReviews} reviews)</span>
          </div>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="detail-desc">{product.description}</p>
          <p className="stock-info">
            {product.stock > 0 ? <><span className="dot green" /> {product.stock} in stock</> : <><span className="dot red" /> Out of stock</>}
          </p>
          <div className="add-row">
            <div className="qty-selector">
              <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
            </div>
            <button className="btn btn-dark btn-full" onClick={handleAdd} disabled={product.stock === 0}>
              {added ? "✓ Added to cart!" : "Add to cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

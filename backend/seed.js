// seed.js — Populates the database with sample products
// Run with: node seed.js
const mongoose = require("mongoose");
require("dotenv").config();
const Product = require("./models/Product");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/shopify-lite";

const products = [
  {
    name: "Wireless Noise-Cancelling Headphones",
    description: "Premium over-ear headphones with 30hr battery, deep bass, and crystal-clear highs. Perfect for commuting, work from home, or travel.",
    price: 89.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    stock: 50,
    rating: 4.5,
    numReviews: 128,
  },
  {
    name: "Minimalist Leather Watch",
    description: "Slim stainless steel case with genuine leather strap. Water resistant to 30m. Japanese quartz movement.",
    price: 149.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    stock: 30,
    rating: 4.7,
    numReviews: 89,
  },
  {
    name: "Portable Bluetooth Speaker",
    description: "360° surround sound with 12hr playback. IPX7 waterproof, perfect for outdoor adventures.",
    price: 59.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
    stock: 75,
    rating: 4.3,
    numReviews: 214,
  },
  {
    name: "Running Sneakers",
    description: "Lightweight mesh upper with responsive foam cushioning. Ideal for daily runs and gym workouts.",
    price: 79.99,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    stock: 60,
    rating: 4.6,
    numReviews: 312,
  },
  {
    name: "Stainless Steel Water Bottle",
    description: "Double-wall vacuum insulated 750ml bottle. Keeps drinks cold 24hr or hot 12hr. BPA free.",
    price: 29.99,
    category: "Home",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",
    stock: 120,
    rating: 4.8,
    numReviews: 445,
  },
  {
    name: "Mechanical Keyboard",
    description: "TKL layout with tactile brown switches. RGB backlighting, aircraft-grade aluminium frame.",
    price: 119.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500",
    stock: 40,
    rating: 4.4,
    numReviews: 176,
  },
  {
    name: "Canvas Backpack",
    description: "Durable 30L waxed canvas backpack with padded laptop sleeve. Fits 15\" laptops.",
    price: 69.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    stock: 45,
    rating: 4.5,
    numReviews: 98,
  },
  {
    name: "Desk Lamp with USB Charging",
    description: "5 colour temperatures, 10 brightness levels. Built-in USB-A & USB-C ports. Touch control.",
    price: 44.99,
    category: "Home",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
    stock: 80,
    rating: 4.2,
    numReviews: 67,
  },
  {
    name: "Polarised Sunglasses",
    description: "UV400 protection with polarised lenses. Lightweight titanium frame. Comes with hard case.",
    price: 54.99,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500",
    stock: 90,
    rating: 4.6,
    numReviews: 203,
  },
  {
    name: "Yoga Mat",
    description: "6mm thick non-slip natural rubber mat with alignment lines. Includes carrying strap.",
    price: 39.99,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1601925228240-87a2cb0a741a?w=500",
    stock: 100,
    rating: 4.7,
    numReviews: 289,
  },
  {
    name: "Smart Fitness Tracker",
    description: "Heart rate, SpO2, sleep tracking. 7-day battery life. iOS & Android compatible.",
    price: 49.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500",
    stock: 65,
    rating: 4.1,
    numReviews: 154,
  },
  {
    name: "Ceramic Pour-Over Coffee Set",
    description: "Handcrafted ceramic dripper with 500ml server. Includes 40 unbleached filters.",
    price: 34.99,
    category: "Home",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
    stock: 55,
    rating: 4.9,
    numReviews: 72,
  },
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log("✅ Connected to MongoDB");
  await Product.deleteMany({});
  console.log("🗑  Cleared existing products");
  await Product.insertMany(products);
  console.log(`🌱 Seeded ${products.length} products`);
  await mongoose.disconnect();
  console.log("👋 Done — disconnected");
}

seed().catch((err) => { console.error(err); process.exit(1); });

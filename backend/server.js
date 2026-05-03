// server.js — Main entry point
// Auth is now handled by Passport.js (Local Strategy) + express-session
// Sessions are persisted in MongoDB via connect-mongo
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const passport = require("./config/passport"); // loads strategy + serialize/deserialize


const authRoutes    = require("./routes/auth");
const productRoutes = require("./routes/products");
const cartRoutes    = require("./routes/cart");
const orderRoutes   = require("./routes/orders");

const app = express();
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/shopify-lite";

// ── Core middleware ───────────────────────────────────────────────────────────
app.use(cors({ origin: "http://localhost:3000", credentials: true })); // credentials:true needed for cookies
app.use(express.json());

// ── Session (must come before passport.session()) ────────────────────────────
app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev_secret_change_me",
    resave: false,
    saveUninitialized: false,
    // Persist sessions in MongoDB so they survive server restarts
    store: MongoStore.create({ mongoUrl: MONGO_URI }),
    cookie: {
      httpOnly: true,   // not accessible via JS (XSS protection)
      secure: false,    // set true in production (HTTPS only)
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    },
  })
);

// ── Passport ──────────────────────────────────────────────────────────────────
app.use(passport.initialize()); // set up passport
app.use(passport.session());    // read req.session.passport and call deserializeUser

// ── Routes ────────────────────────────────────────────────────────────────────
app.use("/api/auth",     authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart",     cartRoutes);
app.use("/api/orders",   orderRoutes);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
  })
  .catch((err) => { console.error("❌ MongoDB error:", err.message); process.exit(1); });

// routes/auth.js — Authentication using Passport Local Strategy
//
// Flow:
//   POST /signup  → create user, auto-login via req.login()
//   POST /login   → passport.authenticate("local") verifies creds, creates session
//   POST /logout  → req.logout() destroys session
//   GET  /me      → returns req.user if session is active

const express = require("express");
const passport = require("../config/passport");
const User = require("../models/User");
const { protect } = require("../middleware/auth");

const router = express.Router();

// ── Signup ────────────────────────────────────────────────────────────────────
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields are required" });

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists)
      return res.status(409).json({ message: "Email already registered" });

    const user = await User.create({ name, email, password });

    // Automatically log the user in after signup (creates session)
    req.login(user, (err) => {
      if (err) return res.status(500).json({ message: "Login after signup failed" });
      res.status(201).json({ _id: user._id, name: user.name, email: user.email });
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── Login ─────────────────────────────────────────────────────────────────────
// passport.authenticate("local") calls the LocalStrategy, checks credentials,
// and on success calls req.login() which triggers serializeUser to write
// the session cookie automatically.
router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(401).json({ message: info?.message || "Invalid credentials" });

    req.login(user, (err) => {
      if (err) return next(err);
      // Return the user object — frontend stores name/email for display
      res.json({ _id: user._id, name: user.name, email: user.email });
    });
  })(req, res, next);
});

// ── Logout ────────────────────────────────────────────────────────────────────
router.post("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.session.destroy(() => res.json({ message: "Logged out" }));
  });
});

// ── Get current user ──────────────────────────────────────────────────────────
router.get("/me", protect, (req, res) => res.json(req.user));

module.exports = router;

// middleware/auth.js — Session-based auth guard (replaces JWT verify)
//
// With Passport, req.isAuthenticated() returns true if deserializeUser
// successfully re-hydrated req.user from the session cookie.
// No token parsing needed — Passport handles it automatically.

const protect = (req, res, next) => {
  if (req.isAuthenticated()) return next();
  res.status(401).json({ message: "Not authenticated. Please log in." });
};

module.exports = { protect };

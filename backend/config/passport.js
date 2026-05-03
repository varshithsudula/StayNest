// config/passport.js — Passport Local Strategy setup
//
// How it works:
//   1. On login, passport calls the LocalStrategy verify function with email + password
//   2. We look up the user and compare the hashed password via bcrypt
//   3. serializeUser saves only the user's _id into the session
//   4. deserializeUser re-fetches the full user on every subsequent request
//      so req.user is always available in protected routes

const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const User = require("../models/User");

// ── Strategy ──────────────────────────────────────────────────────────────────
// "usernameField: email" tells Passport to read req.body.email instead of
// the default req.body.username
passport.use(
  new LocalStrategy({ usernameField: "email" }, async (email, password, done) => {
    try {
      const user = await User.findOne({ email: email.toLowerCase() });

      if (!user) {
        // Return false (not an error) so Passport sends a 401, not a 500
        return done(null, false, { message: "Invalid email or password" });
      }

      const match = await user.matchPassword(password);
      if (!match) {
        return done(null, false, { message: "Invalid email or password" });
      }

      return done(null, user); // ✅ success — user object passed to serializeUser
    } catch (err) {
      return done(err); // unexpected DB error
    }
  })
);

// ── Session serialization ─────────────────────────────────────────────────────
// Store only the user ID in the session cookie (minimal footprint)
passport.serializeUser((user, done) => {
  done(null, user._id);
});

// Re-hydrate the full user object from the DB on every request
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id).select("-password");
    done(null, user);
  } catch (err) {
    done(err);
  }
});

module.exports = passport;

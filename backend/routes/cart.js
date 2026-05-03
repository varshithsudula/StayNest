// routes/cart.js
// NOTE: Cart is stored client-side (localStorage) in this demo.
// These endpoints exist to demonstrate the pattern and validate products.
const express = require("express");
const Product = require("../models/Product");
const { protect } = require("../middleware/auth");

const router = express.Router();

// POST /api/cart/validate — verifies product IDs and returns fresh prices
router.post("/validate", protect, async (req, res) => {
  try {
    const { items } = req.body; // [{ productId, quantity }]
    if (!items || !items.length)
      return res.status(400).json({ message: "Cart is empty" });

    const validated = await Promise.all(
      items.map(async ({ productId, quantity }) => {
        const product = await Product.findById(productId);
        if (!product) throw new Error(`Product ${productId} not found`);
        if (product.stock < quantity)
          throw new Error(`Insufficient stock for "${product.name}"`);
        return {
          product: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity,
        };
      })
    );

    res.json({ items: validated });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;

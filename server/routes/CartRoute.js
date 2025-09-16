const express = require('express');
const router = express.Router();
const Cart = require('../models/CartModel');
const Product = require('../models/ProductModel.js');

const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.userId) return next();
  return res.status(401).json({ message: 'Unauthorized' });
};

router.post('/add', isAuthenticated, async (req, res) => {
  const { productId } = req.body;
  const userId = req.session.userId;

  let cart = await Cart.findOne({ userId });

  if (cart) {
    const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += 1;
    } else {
      cart.items.push({ productId });
    }

    await cart.save();
    return res.json(cart);
  }

  const newCart = await Cart.create({
    userId,
    items: [{ productId }],
  });

  res.json(newCart);
});

router.get('/', isAuthenticated, async (req, res) => {
  const userId = req.session.userId;

  const cart = await Cart.findOne({ userId }).populate('items.productId');
  res.json(cart || { items: [] });
});

router.delete('/remove/:productId', isAuthenticated, async (req, res) => {
  const userId = req.session.userId;
  const productId = req.params.productId;

  const cart = await Cart.findOne({ userId });
  if (!cart) return res.status(404).json({ message: 'Cart not found' });

  cart.items = cart.items.filter(item => item.productId.toString() !== productId);
  await cart.save();

  res.json(cart);
});

router.put("/update/:productId", isAuthenticated, async (req, res) => {
    try {
      const { productId } = req.params;
      const { action } = req.body;
      const userId = req.session.userId; 
  
      const cart = await Cart.findOne({ userId });
  
      if (!cart) return res.status(404).json({ message: "Cart not found" });
  
      const item = cart.items.find(item => item.productId.toString() === productId);
  
      if (!item) return res.status(404).json({ message: "Item not found in cart" });
  
      if (action === "increase") {
        item.quantity += 1;
      } else if (action === "decrease") {
        if (item.quantity > 1) item.quantity -= 1;
      }
  
      await cart.save();
  
      const populatedCart = await cart.populate("items.productId");
  
      res.json({ items: populatedCart.items });
    } catch (err) {
      console.error("Error updating quantity:", err);
      res.status(500).json({ message: "Server error" });
    }
  });
  

module.exports = router;

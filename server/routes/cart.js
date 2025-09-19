const express = require('express');
const router = express.Router();

// In-memory cart storage (in production, use database)
let carts = {};

// Get cart for session
router.get('/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  const cart = carts[sessionId] || { items: [], total: 0 };
  res.json(cart);
});

// Add item to cart
router.post('/:sessionId/add', (req, res) => {
  const { sessionId } = req.params;
  const { productId, quantity, product } = req.body;
  
  if (!carts[sessionId]) {
    carts[sessionId] = { items: [], total: 0 };
  }
  
  const existingItem = carts[sessionId].items.find(item => item.productId === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    carts[sessionId].items.push({
      productId,
      quantity,
      product,
      price: product.price
    });
  }
  
  // Calculate total
  carts[sessionId].total = carts[sessionId].items.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);
  
  res.json(carts[sessionId]);
});

// Update item quantity
router.put('/:sessionId/update', (req, res) => {
  const { sessionId } = req.params;
  const { productId, quantity } = req.body;
  
  if (!carts[sessionId]) {
    return res.status(404).json({ message: 'Cart not found' });
  }
  
  const item = carts[sessionId].items.find(item => item.productId === productId);
  if (item) {
    item.quantity = quantity;
    
    // Remove item if quantity is 0
    if (quantity === 0) {
      carts[sessionId].items = carts[sessionId].items.filter(item => item.productId !== productId);
    }
    
    // Recalculate total
    carts[sessionId].total = carts[sessionId].items.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);
  }
  
  res.json(carts[sessionId]);
});

// Remove item from cart
router.delete('/:sessionId/remove/:productId', (req, res) => {
  const { sessionId, productId } = req.params;
  
  if (!carts[sessionId]) {
    return res.status(404).json({ message: 'Cart not found' });
  }
  
  carts[sessionId].items = carts[sessionId].items.filter(item => item.productId !== productId);
  
  // Recalculate total
  carts[sessionId].total = carts[sessionId].items.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);
  
  res.json(carts[sessionId]);
});

// Clear cart
router.delete('/:sessionId/clear', (req, res) => {
  const { sessionId } = req.params;
  carts[sessionId] = { items: [], total: 0 };
  res.json(carts[sessionId]);
});

module.exports = router;

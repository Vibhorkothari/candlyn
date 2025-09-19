const express = require('express');
const router = express.Router();

// In-memory orders storage (in production, use database)
let orders = [];

// Create new order
router.post('/', (req, res) => {
  const { items, total, customerInfo, shippingInfo } = req.body;
  
  const order = {
    id: Date.now().toString(),
    items,
    total,
    customerInfo,
    shippingInfo,
    status: 'pending',
    createdAt: new Date(),
    trackingNumber: Math.random().toString(36).substr(2, 9).toUpperCase()
  };
  
  orders.push(order);
  
  res.json({
    message: 'Order created successfully',
    orderId: order.id,
    trackingNumber: order.trackingNumber
  });
});

// Get order by ID
router.get('/:orderId', (req, res) => {
  const { orderId } = req.params;
  const order = orders.find(o => o.id === orderId);
  
  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  
  res.json(order);
});

// Get orders by email
router.get('/customer/:email', (req, res) => {
  const { email } = req.params;
  const customerOrders = orders.filter(o => o.customerInfo.email === email);
  res.json(customerOrders);
});

module.exports = router;

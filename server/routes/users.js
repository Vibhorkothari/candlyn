const express = require('express');
const router = express.Router();

// Simple user routes (in production, implement proper authentication)
router.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  
  // In production, hash password and save to database
  res.json({
    message: 'User registered successfully',
    user: { name, email }
  });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  // In production, verify credentials
  res.json({
    message: 'Login successful',
    token: 'mock-jwt-token',
    user: { email }
  });
});

module.exports = router;

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  originalPrice: {
    type: Number,
    min: 0
  },
  category: {
    type: String,
    required: true,
    enum: ['scented', 'unscented', 'seasonal', 'luxury', 'gift-sets']
  },
  size: {
    type: String,
    enum: ['small', 'medium', 'large', 'extra-large']
  },
  burnTime: {
    type: String,
    required: true
  },
  materials: {
    type: [String],
    required: true
  },
  scent: {
    type: String,
    required: true
  },
  images: {
    type: [String],
    required: true
  },
  inStock: {
    type: Boolean,
    default: true
  },
  stockQuantity: {
    type: Number,
    default: 0,
    min: 0
  },
  featured: {
    type: Boolean,
    default: false
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  tags: {
    type: [String]
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);

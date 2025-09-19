import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiStar, FiShoppingCart, FiHeart } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import Logo from '../components/Logo';
import '../styles/pages.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    // Mock featured products data
    const mockProducts = [
      {
        id: 1,
        name: 'Lavender Dreams',
        scent: 'Lavender & Vanilla',
        price: 24.99,
        originalPrice: 29.99,
        rating: 4.8,
        reviews: 124,
        burnTime: '40-50 hours',
        image: null,
        badge: 'Best Seller'
      },
      {
        id: 2,
        name: 'Ocean Breeze',
        scent: 'Sea Salt & Sage',
        price: 22.99,
        originalPrice: 27.99,
        rating: 4.6,
        reviews: 89,
        burnTime: '35-45 hours',
        image: null,
        badge: 'New'
      },
      {
        id: 3,
        name: 'Cozy Cabin',
        scent: 'Cedar & Cinnamon',
        price: 26.99,
        originalPrice: 31.99,
        rating: 4.9,
        reviews: 156,
        burnTime: '45-55 hours',
        image: null,
        badge: 'Popular'
      }
    ];
    setFeaturedProducts(mockProducts);
  }, []);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <div className="tagline">Handcrafted with Love</div>
            <h1>Illuminate Your Space with CANDLYN</h1>
            <p>
              Discover our premium collection of hand-poured candles that bring warmth, 
              fragrance, and ambiance to every corner of your home.
            </p>
            <Link to="/products" className="cta-button">
              Shop Now <FiArrowRight />
            </Link>
          </div>
          <div className="hero-image">
            <div className="candle-image">
              <img src="/photo1.png" alt="CANDLYN Candles" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section">
        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">
            Our most popular candles, carefully selected for their exceptional quality and enchanting fragrances.
          </p>
        </div>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="about-content">
          <div className="about-text">
            <h3>About CANDLYN</h3>
            <p>
              We believe that every candle tells a story. Our handcrafted candles are made 
              with the finest natural ingredients, creating moments of peace and tranquility 
              in your daily life.
            </p>
            <p>
              From our family to yours, we pour love, care, and attention into every candle 
              we create. Each piece is unique, just like the memories you'll make with them.
            </p>
          </div>
          <div className="about-image">
            <img src="/photo1.png" alt="About CANDLYN" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
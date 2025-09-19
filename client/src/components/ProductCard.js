import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart, FiStar, FiEye } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useNotification } from '../context/NotificationContext';
import '../styles/components/ProductCard.css';


const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const { addToCart } = useCart();
  const { showSuccess, showError } = useNotification();

  const handleAddToCart = async () => {
    try {
      setIsAddingToCart(true);
      await addToCart(product, 1);
      showSuccess(`${product.name} added to cart!`);
    } catch (error) {
      showError('Failed to add item to cart. Please try again.');
      console.error('Add to cart error:', error);
    } finally {
      setTimeout(() => setIsAddingToCart(false), 1000);
    }
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  const calculateDiscount = () => {
    if (product.originalPrice && product.price < product.originalPrice) {
      return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    }
    return 0;
  };

  const discount = calculateDiscount();

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FiStar key={i} fill="#D4AF37" color="#D4AF37" />);
    }

    if (hasHalfStar) {
      stars.push(<FiStar key="half" fill="#D4AF37" color="#D4AF37" />);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FiStar key={`empty-${i}`} color="#E5E5E5" />);
    }

    return stars;
  };

  return (
    <motion.div
      className="product-card"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <div className="product-image-container">
        {product.badge && <div className="product-badge">{product.badge}</div>}
        {discount > 0 && <div className="product-badge">-{discount}%</div>}
        
        <button className="wishlist-button" onClick={toggleWishlist}>
          <FiHeart fill={isWishlisted ? '#F4A6C7' : 'none'} />
        </button>
        
        {product.images && product.images[0] ? (
          <img src={product.images[0]} alt={product.name} className="product-image" />
        ) : (
          <div className="placeholder-icon">🕯️</div>
        )}
        
        <div className="quick-actions">
          <Link to={`/product/${product.id}`} className="quick-action-button">
            <FiEye />
          </Link>
          <button className="quick-action-button" onClick={handleAddToCart} disabled={isAddingToCart}>
            <FiShoppingCart />
          </button>
        </div>
      </div>
      
      <div className="product-card-content">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-scent">{product.scent}</p>
        
        <div className="product-rating">
          <div className="stars">
            {renderStars(product.rating)}
          </div>
          <span className="rating-text">({product.reviews})</span>
        </div>
        
        <div className="price-container">
          <span className="product-price">${product.price}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <>
              <span className="original-price">${product.originalPrice}</span>
              {discount > 0 && <span className="discount-badge">Save {discount}%</span>}
            </>
          )}
        </div>
        
        <p className="burn-time">Burn time: {product.burnTime}</p>
        
        <button className="add-to-cart-button" onClick={handleAddToCart} disabled={isAddingToCart}>
          {isAddingToCart ? 'Adding...' : 'Add to Cart'}
          <FiShoppingCart />
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;

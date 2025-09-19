import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingBag, FiTrash2, FiPlus, FiMinus, FiArrowLeft } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import '../styles/pages.css';

const Cart = () => {
  const { items: cartItems, updateQuantity, removeFromCart, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const calculateSubtotal = () => {
    return cartItems ? cartItems.reduce((total, item) => total + (item.price * item.quantity), 0) : 0;
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.08; // 8% tax
  };

  const calculateShipping = () => {
    const subtotal = calculateSubtotal();
    if (subtotal > 75) return 0; // Free shipping over $75
    if (subtotal > 50) return 5.99; // Reduced shipping
    return 9.99; // Standard shipping
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax() + calculateShipping();
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    
    // Simulate checkout process
    setTimeout(() => {
      setIsCheckingOut(false);
      clearCart();
      alert('Thank you for your order! Your candles will be shipped soon.');
    }, 2000);
  };

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="cart-container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <p>Your cart is currently empty</p>
        </div>
        
        <div className="empty-cart">
          <div className="empty-cart-icon">
            <FiShoppingBag />
          </div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any candles to your cart yet.</p>
          <Link to="/products" className="shop-button">
            <FiShoppingBag />
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      {/* Cart Header */}
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <p>{cartItems ? cartItems.length : 0} item{cartItems && cartItems.length !== 1 ? 's' : ''} in your cart</p>
      </div>

      {/* Cart Content */}
      <div className="cart-content">
        {/* Cart Items */}
        <div className="cart-items">
          <div className="cart-items-header">
            <h2>Your Items</h2>
          </div>
          
          {cartItems && cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-image">
                {item.image ? (
                  <img src={item.image} alt={item.name} />
                ) : (
                  <span>🕯️</span>
                )}
              </div>
              
              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-scent">{item.scent}</p>
              </div>
              
              <div className="cart-item-price">
                ${item.price.toFixed(2)}
              </div>
              
              <div className="cart-item-quantity">
                <button
                  className="quantity-button"
                  onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                >
                  <FiMinus />
                </button>
                <input
                  type="number"
                  className="quantity-input"
                  value={item.quantity}
                  onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)}
                  min="1"
                />
                <button
                  className="quantity-button"
                  onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                >
                  <FiPlus />
                </button>
              </div>
              
              <div className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
              
              <button
                className="cart-item-remove"
                onClick={() => removeFromCart(item.id)}
                title="Remove item"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="cart-summary">
          <h2>Order Summary</h2>
          
          <div className="summary-row">
            <span className="summary-label">Subtotal</span>
            <span className="summary-value">${calculateSubtotal().toFixed(2)}</span>
          </div>
          
          <div className="summary-row">
            <span className="summary-label">Shipping</span>
            <span className="summary-value">
              {calculateShipping() === 0 ? 'FREE' : `$${calculateShipping().toFixed(2)}`}
            </span>
          </div>
          
          <div className="summary-row">
            <span className="summary-label">Tax</span>
            <span className="summary-value">${calculateTax().toFixed(2)}</span>
          </div>
          
          <div className="summary-row">
            <span className="summary-label">Total</span>
            <span className="summary-value">${calculateTotal().toFixed(2)}</span>
          </div>

          {calculateShipping() > 0 && calculateSubtotal() < 75 && (
            <div className="shipping-note">
              <small>
                Add ${(75 - calculateSubtotal()).toFixed(2)} more for free shipping!
              </small>
            </div>
          )}

          <button
            className="checkout-button"
            onClick={handleCheckout}
            disabled={isCheckingOut}
          >
            {isCheckingOut ? (
              <>
                <div className="loading-spinner"></div>
                Processing...
              </>
            ) : (
              <>
                <FiShoppingBag />
                Proceed to Checkout
              </>
            )}
          </button>

          <Link to="/products" className="continue-shopping">
            <FiArrowLeft />
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
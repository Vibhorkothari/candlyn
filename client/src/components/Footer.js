import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import Logo from './Logo';
import '../styles/components/Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-top">
          <div className="footer-section">
            <Logo size="medium" isWhite={true} useImage={true} />
            <p>
              CANDLYN brings you the finest handcrafted candles, each one carefully made 
              to bring warmth, fragrance, and ambiance to your home. Our premium candles 
              are crafted with love and the finest ingredients.
            </p>
            <div className="social-links">
              <a href="https://instagram.com/candlyn" className="social-link" aria-label="Instagram">
                <FiInstagram />
              </a>
              <a href="https://facebook.com/candlyn" className="social-link" aria-label="Facebook">
                <FiFacebook />
              </a>
              <a href="https://twitter.com/candlyn" className="social-link" aria-label="Twitter">
                <FiTwitter />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/cart">Shopping Cart</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Customer Service</h3>
            <ul className="footer-links">
              <li><Link to="/shipping">Shipping Info</Link></li>
              <li><Link to="/returns">Returns & Exchanges</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/support">Customer Support</Link></li>
              <li><Link to="/size-guide">Size Guide</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contact Info</h3>
            <div className="contact-info">
              <div className="contact-item">
                <FiMapPin />
                <span>123 Candle Street, Fragrance City, FC 12345</span>
              </div>
              <div className="contact-item">
                <FiPhone />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <FiMail />
                <span>hello@candlyn.com</span>
              </div>
            </div>

            <div className="newsletter">
              <h4>Newsletter</h4>
              <p>Subscribe to get updates on new products and exclusive offers.</p>
              <form className="newsletter-form">
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Enter your email"
                  required
                />
                <button type="submit" className="newsletter-button">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">
            <p>&copy; 2025 CANDLYN. All rights reserved.</p>
          </div>
          <ul className="footer-links-bottom">
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms of Service</Link></li>
            <li><Link to="/cookies">Cookie Policy</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
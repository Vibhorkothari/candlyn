import React from 'react';
import '../styles/components/Logo.css';

const Logo = ({ size = 'medium', isWhite = false, useImage = true }) => {
  // For now, let's use the text version to ensure it works
  if (!useImage) {
    return (
      <div className="logo-container">
        <div className="fallback-logo">
          <h1 className={`brand-name size-${size} ${isWhite ? 'is-white' : ''}`}>
            CANDLYN
          </h1>
          <span className={`tagline size-${size} ${isWhite ? 'is-white' : ''}`}>
            lit. literally
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="logo-container">
      <img 
        src="/candlyn-logo.jpg" 
        alt="CANDLYN - lit. literally" 
        className={`logo-image size-${size}`}
      />
    </div>
  );
};

export default Logo;
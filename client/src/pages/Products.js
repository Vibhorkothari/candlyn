import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiFilter, FiGrid, FiList, FiSearch, FiX } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import '../styles/pages.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('name');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter states
  const [filters, setFilters] = useState({
    search: '',
    categories: [],
    priceRange: { min: '', max: '' },
    rating: 0
  });

  useEffect(() => {
    // Mock products data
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
        category: 'Floral',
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
        category: 'Fresh',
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
        category: 'Woody',
        image: null,
        badge: 'Popular'
      },
      {
        id: 4,
        name: 'Vanilla Bean',
        scent: 'Vanilla & Caramel',
        price: 23.99,
        originalPrice: 28.99,
        rating: 4.7,
        reviews: 98,
        burnTime: '38-48 hours',
        category: 'Sweet',
        image: null,
        badge: 'Classic'
      },
      {
        id: 5,
        name: 'Citrus Burst',
        scent: 'Orange & Lemon',
        price: 21.99,
        originalPrice: 26.99,
        rating: 4.5,
        reviews: 67,
        burnTime: '32-42 hours',
        category: 'Citrus',
        image: null,
        badge: 'Fresh'
      },
      {
        id: 6,
        name: 'Rose Garden',
        scent: 'Rose & Jasmine',
        price: 27.99,
        originalPrice: 32.99,
        rating: 4.8,
        reviews: 112,
        burnTime: '42-52 hours',
        category: 'Floral',
        image: null,
        badge: 'Premium'
      }
    ];

    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
    setLoading(false);
  }, []);

  useEffect(() => {
    let filtered = [...products];

    // Search filter
    if (filters.search) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        product.scent.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter(product =>
        filters.categories.includes(product.category)
      );
    }

    // Price filter
    if (filters.priceRange.min) {
      filtered = filtered.filter(product => product.price >= parseFloat(filters.priceRange.min));
    }
    if (filters.priceRange.max) {
      filtered = filtered.filter(product => product.price <= parseFloat(filters.priceRange.max));
    }

    // Rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter(product => product.rating >= filters.rating);
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredProducts(filtered);
  }, [products, filters, sortBy]);

  const handleCategoryChange = (category) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  const handleRatingChange = (rating) => {
    setFilters(prev => ({
      ...prev,
      rating: prev.rating === rating ? 0 : rating
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      categories: [],
      priceRange: { min: '', max: '' },
      rating: 0
    });
  };

  const categories = ['Floral', 'Fresh', 'Woody', 'Sweet', 'Citrus'];

  if (loading) {
    return (
      <div className="products-container">
        <div className="loading">
          <div className="loading-spinner"></div>
          Loading products...
        </div>
      </div>
    );
  }

  return (
    <div className="products-container">
      {/* Products Header */}
      <div className="products-header">
        <h1>Our Candle Collection</h1>
        <p>Discover our handcrafted candles, each one carefully made to bring warmth and fragrance to your home.</p>
      </div>

      {/* Filters and Products */}
      <div className="filters-and-products">
        {/* Filters Sidebar */}
        <div className={`filters-sidebar ${showMobileFilters ? 'show' : ''}`}>
          <button 
            className="close-button"
            onClick={() => setShowMobileFilters(false)}
          >
            <FiX />
          </button>
          
          <div className="filter-section">
            <h3>Search</h3>
            <input
              type="text"
              className="search-input"
              placeholder="Search candles..."
              value={filters.search}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
            />
          </div>

          <div className="filter-section">
            <h3>Categories</h3>
            <ul className="category-list">
              {categories.map(category => (
                <li key={category} className="category-item">
                  <label>
                    <input
                      type="checkbox"
                      checked={filters.categories.includes(category)}
                      onChange={() => handleCategoryChange(category)}
                    />
                    {category}
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <div className="filter-section">
            <h3>Price Range</h3>
            <div className="price-range">
              <input
                type="number"
                className="price-input"
                placeholder="Min"
                value={filters.priceRange.min}
                onChange={(e) => setFilters(prev => ({
                  ...prev,
                  priceRange: { ...prev.priceRange, min: e.target.value }
                }))}
              />
              <span>-</span>
              <input
                type="number"
                className="price-input"
                placeholder="Max"
                value={filters.priceRange.max}
                onChange={(e) => setFilters(prev => ({
                  ...prev,
                  priceRange: { ...prev.priceRange, max: e.target.value }
                }))}
              />
            </div>
          </div>

          <div className="filter-section">
            <h3>Rating</h3>
            <div className="rating-filter">
              {[5, 4, 3, 2, 1].map(rating => (
                <span
                  key={rating}
                  className={`rating-star ${filters.rating >= rating ? 'active' : ''}`}
                  onClick={() => handleRatingChange(rating)}
                >
                  ★
                </span>
              ))}
            </div>
          </div>

          <button className="apply-filters-button" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>

        {/* Products Content */}
        <div className="products-content">
          {/* Mobile Filter Toggle */}
          <button
            className="mobile-filter-toggle"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
          >
            <FiFilter /> Filters
          </button>

          {/* View Toggle and Sort */}
          <div className="view-toggle">
            <div className="view-toggle-buttons">
              <button
                className={`view-button ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Grid View"
              >
                <FiGrid />
              </button>
              <button
                className={`view-button ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                title="List View"
              >
                <FiList />
              </button>
            </div>
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className={`products-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="no-products">
              <h3>No products found</h3>
              <p>Try adjusting your filters to see more products.</p>
              <button onClick={clearFilters}>Clear All Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
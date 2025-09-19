import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit, FiTrash2, FiEye, FiArrowLeft, FiSearch, FiFilter } from 'react-icons/fi';
import { useNotification } from '../../context/NotificationContext';
import '../../styles/admin/AdminProducts.css';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [showBulkActions, setShowBulkActions] = useState(false);
  
  const { showNotification } = useNotification();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      // Mock data for now
      const mockProducts = [
        {
          id: 1,
          name: "Lavender Dreams",
          category: "Aromatherapy",
          price: 29.99,
          stock: 50,
          status: "active",
          image: "/api/placeholder/300/300"
        },
        {
          id: 2,
          name: "Vanilla Sunset",
          category: "Decorative",
          price: 24.99,
          stock: 30,
          status: "active",
          image: "/api/placeholder/300/300"
        },
        {
          id: 3,
          name: "Ocean Breeze",
          category: "Seasonal",
          price: 34.99,
          stock: 0,
          status: "inactive",
          image: "/api/placeholder/300/300"
        }
      ];
      setProducts(mockProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
      showNotification('Failed to load products', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        setProducts(prev => prev.filter(p => p.id !== productId));
        showNotification('Product deleted successfully', 'success');
      } catch (error) {
        showNotification('Failed to delete product', 'error');
      }
    }
  };

  const handleBulkDelete = async () => {
    if (window.confirm(`Are you sure you want to delete ${selectedProducts.length} products?`)) {
      try {
        setProducts(prev => prev.filter(p => !selectedProducts.includes(p.id)));
        setSelectedProducts([]);
        setShowBulkActions(false);
        showNotification('Products deleted successfully', 'success');
      } catch (error) {
        showNotification('Failed to delete products', 'error');
      }
    }
  };

  const handleSelectProduct = (productId) => {
    setSelectedProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleSelectAll = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map(p => p.id));
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !filterCategory || product.category === filterCategory;
    const matchesStatus = !filterStatus || product.status === filterStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categories = [...new Set(products.map(p => p.category))];

  if (loading) {
    return (
      <div className="admin-products">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
          <div>Loading products...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-products">
      <div className="admin-products-header">
        <div className="admin-products-header-content">
          <div className="admin-products-header-left">
            <h1>Products</h1>
            <p>Manage your candle inventory</p>
          </div>
          <div className="admin-products-header-right">
            <Link to="/admin/products/add" className="admin-add-product-button">
              <FiPlus />
              Add Product
            </Link>
          </div>
        </div>
      </div>

      <div className="admin-products-content">
        <div className="admin-products-filters">
          <div className="admin-search-box">
            <FiSearch className="admin-search-icon" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="admin-search-input"
            />
          </div>

          <div className="admin-filter-group">
            <FiFilter className="admin-filter-icon" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="admin-filter-select"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="admin-filter-group">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="admin-filter-select"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        {selectedProducts.length > 0 && (
          <div className="admin-bulk-actions">
            <div className="admin-bulk-actions-info">
              {selectedProducts.length} product(s) selected
            </div>
            <div className="admin-bulk-actions-buttons">
              <button 
                onClick={handleBulkDelete}
                className="admin-bulk-delete-button"
              >
                <FiTrash2 />
                Delete Selected
              </button>
              <button 
                onClick={() => setSelectedProducts([])}
                className="admin-bulk-clear-button"
              >
                Clear Selection
              </button>
            </div>
          </div>
        )}

        <div className="admin-products-table-container">
          <table className="admin-products-table">
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                    onChange={handleSelectAll}
                    className="admin-checkbox"
                  />
                </th>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <motion.tr 
                  key={product.id}
                  className="admin-product-row"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedProducts.includes(product.id)}
                      onChange={() => handleSelectProduct(product.id)}
                      className="admin-checkbox"
                    />
                  </td>
                  <td>
                    <div className="admin-product-info">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="admin-product-image"
                      />
                      <div className="admin-product-details">
                        <div className="admin-product-name">{product.name}</div>
                        <div className="admin-product-id">ID: {product.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="admin-product-category">{product.category}</span>
                  </td>
                  <td>
                    <span className="admin-product-price">${product.price}</span>
                  </td>
                  <td>
                    <span className={`admin-product-stock ${product.stock === 0 ? 'out-of-stock' : ''}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td>
                    <span className={`admin-product-status ${product.status}`}>
                      {product.status}
                    </span>
                  </td>
                  <td>
                    <div className="admin-product-actions">
                      <Link 
                        to={`/admin/products/${product.id}`}
                        className="admin-action-button view"
                        title="View Product"
                      >
                        <FiEye />
                      </Link>
                      <Link 
                        to={`/admin/products/${product.id}/edit`}
                        className="admin-action-button edit"
                        title="Edit Product"
                      >
                        <FiEdit />
                      </Link>
                      <button 
                        onClick={() => handleDelete(product.id)}
                        className="admin-action-button delete"
                        title="Delete Product"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>

          {filteredProducts.length === 0 && (
            <div className="admin-no-products">
              <div className="admin-no-products-icon">📦</div>
              <h3>No products found</h3>
              <p>Try adjusting your search or filters</p>
              <Link to="/admin/products/add" className="admin-add-first-product-button">
                <FiPlus />
                Add Your First Product
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;
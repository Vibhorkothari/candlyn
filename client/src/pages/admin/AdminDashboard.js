import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPackage, FiShoppingCart, FiUsers, FiDollarSign, FiTrendingUp, FiTrendingDown, FiSettings, FiPlus, FiRefreshCw, FiAlertCircle, FiEye, FiChevronRight } from 'react-icons/fi';
import { useNotification } from '../../context/NotificationContext';
import '../../styles/admin/AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalProducts: 0,
    totalCustomers: 0,
    totalRevenue: 0,
    ordersChange: 0,
    productsChange: 0,
    customersChange: 0,
    revenueChange: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const { showNotification } = useNotification();

  useEffect(() => {
    fetchDashboardData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchDashboardData = async () => {
    try {
      // Mock data for now
      const mockStats = {
        totalOrders: 127,
        totalProducts: 23,
        totalCustomers: 89,
        totalRevenue: 12450.99,
        ordersChange: 12,
        productsChange: 5,
        customersChange: 18,
        revenueChange: 25
      };
      setStats(mockStats);

      // Mock recent orders
      const mockOrders = [
        {
          _id: '1',
          orderNumber: 'ORD-001',
          customer: { name: 'John Doe' },
          status: 'pending',
          createdAt: new Date().toISOString()
        },
        {
          _id: '2',
          orderNumber: 'ORD-002',
          customer: { name: 'Jane Smith' },
          status: 'processing',
          createdAt: new Date().toISOString()
        }
      ];
      setRecentOrders(mockOrders);
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      showNotification('Failed to load dashboard data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getChangeIcon = (change) => {
    if (change > 0) return <FiTrendingUp />;
    if (change < 0) return <FiTrendingDown />;
    return null;
  };

  const getChangeClass = (change) => {
    if (change > 0) return 'positive';
    if (change < 0) return 'negative';
    return 'neutral';
  };

  const quickActions = [
    {
      icon: FiPlus,
      title: 'Add Product',
      description: 'Create a new candle product',
      link: '/admin/products/add',
      color: '#8B4513'
    },
    {
      icon: FiShoppingCart,
      title: 'View Orders',
      description: 'Manage customer orders',
      link: '/admin/orders',
      color: '#059669'
    },
    {
      icon: FiUsers,
      title: 'Customers',
      description: 'View customer analytics',
      link: '/admin/customers',
      color: '#2563eb'
    },
    {
      icon: FiSettings,
      title: 'Settings',
      description: 'Configure store settings',
      link: '/admin/settings',
      color: '#7c3aed'
    }
  ];

  if (loading) {
    return (
      <div className="admin-dashboard">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
          <FiRefreshCw style={{ animation: 'spin 1s linear infinite', fontSize: '2rem', color: '#8B4513' }} />
          <span style={{ marginLeft: '1rem', fontSize: '1.125rem', color: '#6b7280' }}>Loading dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      
      <div className="admin-stats-grid">
        <motion.div 
          className="admin-stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="admin-stat-header">
            <h3 className="admin-stat-title">Total Orders</h3>
            <div className={`admin-stat-icon orders`}>
              <FiShoppingCart />
            </div>
          </div>
          <div className="admin-stat-value">{stats.totalOrders}</div>
          <div className={`admin-stat-change ${getChangeClass(stats.ordersChange)}`}>
            {getChangeIcon(stats.ordersChange)}
            <span>{Math.abs(stats.ordersChange)}% from last month</span>
          </div>
        </motion.div>

        <motion.div 
          className="admin-stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="admin-stat-header">
            <h3 className="admin-stat-title">Products</h3>
            <div className={`admin-stat-icon products`}>
              <FiPackage />
            </div>
          </div>
          <div className="admin-stat-value">{stats.totalProducts}</div>
          <div className={`admin-stat-change ${getChangeClass(stats.productsChange)}`}>
            {getChangeIcon(stats.productsChange)}
            <span>{Math.abs(stats.productsChange)}% from last month</span>
          </div>
        </motion.div>

        <motion.div 
          className="admin-stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="admin-stat-header">
            <h3 className="admin-stat-title">Customers</h3>
            <div className={`admin-stat-icon customers`}>
              <FiUsers />
            </div>
          </div>
          <div className="admin-stat-value">{stats.totalCustomers}</div>
          <div className={`admin-stat-change ${getChangeClass(stats.customersChange)}`}>
            {getChangeIcon(stats.customersChange)}
            <span>{Math.abs(stats.customersChange)}% from last month</span>
          </div>
        </motion.div>

        <motion.div 
          className="admin-stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="admin-stat-header">
            <h3 className="admin-stat-title">Revenue</h3>
            <div className={`admin-stat-icon revenue`}>
              <FiDollarSign />
            </div>
          </div>
          <div className="admin-stat-value">{formatCurrency(stats.totalRevenue)}</div>
          <div className={`admin-stat-change ${getChangeClass(stats.revenueChange)}`}>
            {getChangeIcon(stats.revenueChange)}
            <span>{Math.abs(stats.revenueChange)}% from last month</span>
          </div>
        </motion.div>
      </div>

      <div className="admin-sections">
        <div className="admin-recent-orders">
          <div className="admin-recent-orders-header">
            <h3>Recent Orders</h3>
            <Link to="/admin/orders" className="admin-view-all-link">
              View All <FiEye />
            </Link>
          </div>
          
          {recentOrders.length > 0 ? (
            <ul className="admin-orders-list">
              <AnimatePresence>
                {recentOrders.map((order, index) => (
                  <motion.li 
                    key={order._id || order.id}
                    className="admin-order-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="admin-order-info">
                      <div className="admin-order-id">Order #{order.orderNumber || order._id}</div>
                      <div className="admin-order-customer">
                        {order.customer?.name || 'Guest Customer'}
                      </div>
                      <div className="admin-order-date">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div className={`admin-order-status ${order.status}`}>
                      {order.status}
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          ) : (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>
              <FiAlertCircle style={{ fontSize: '2rem', marginBottom: '1rem' }} />
              <p>No recent orders found</p>
            </div>
          )}
        </div>

        <div className="admin-quick-actions">
          <h3>Quick Actions</h3>
          <ul className="admin-quick-actions-list">
            {quickActions.map((action, index) => (
              <motion.li 
                key={action.link}
                className="admin-quick-action-item"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={action.link} style={{ display: 'contents' }}>
                  <div className="admin-quick-action-icon" style={{ background: action.color }}>
                    <action.icon />
                  </div>
                  <div className="admin-quick-action-content">
                    <div className="admin-quick-action-title">{action.title}</div>
                    <div className="admin-quick-action-description">{action.description}</div>
                  </div>
                  <FiChevronRight className="admin-quick-action-arrow" />
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
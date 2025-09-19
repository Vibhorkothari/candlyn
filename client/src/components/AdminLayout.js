import React, { useState } from 'react';
import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiHome, 
  FiPackage, 
  FiShoppingCart, 
  FiUsers, 
  FiSettings, 
  FiMenu, 
  FiLogOut,
  FiChevronRight
} from 'react-icons/fi';
import { useAdmin } from '../context/AdminContext';
import '../styles/admin/AdminLayout.css';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, logout } = useAdmin();
  const location = useLocation();

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const handleLogout = () => {
    logout();
  };

  const navItems = [
    { path: '/admin', icon: FiHome, label: 'Dashboard', exact: true },
    { 
      path: '/admin/products', 
      icon: FiPackage, 
      label: 'Products',
      submenu: [
        { path: '/admin/products', label: 'All Products' },
        { path: '/admin/products/add', label: 'Add Product' },
        { path: '/admin/products/categories', label: 'Categories' }
      ]
    },
    { 
      path: '/admin/orders', 
      icon: FiShoppingCart, 
      label: 'Orders',
      submenu: [
        { path: '/admin/orders', label: 'All Orders' },
        { path: '/admin/orders/pending', label: 'Pending' },
        { path: '/admin/orders/completed', label: 'Completed' }
      ]
    },
    { 
      path: '/admin/customers', 
      icon: FiUsers, 
      label: 'Customers',
      submenu: [
        { path: '/admin/customers', label: 'All Customers' },
        { path: '/admin/customers/analytics', label: 'Analytics' }
      ]
    },
    { path: '/admin/settings', icon: FiSettings, label: 'Settings' }
  ];

  const isActiveRoute = (path, exact = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="admin-layout-container">
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className={`admin-overlay ${sidebarOpen ? 'overlay-open' : ''}`}
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="admin-sidebar-header">
          <h2 className="admin-sidebar-title">CANDLYN</h2>
          <p className="admin-sidebar-subtitle">Admin Dashboard</p>
        </div>

        <nav>
          <ul className="admin-nav">
            {navItems.map((item) => (
              <li key={item.path} className="admin-nav-item">
                <Link
                  to={item.path}
                  className={`admin-nav-link ${isActiveRoute(item.path, item.exact) ? 'active' : ''}`}
                  onClick={closeSidebar}
                >
                  <item.icon className="admin-nav-icon" />
                  <span className="admin-nav-text">{item.label}</span>
                  {item.submenu && <FiChevronRight className="admin-nav-arrow" />}
                </Link>
                
                {item.submenu && isActiveRoute(item.path) && (
                  <ul className="admin-submenu">
                    {item.submenu.map((subItem) => (
                      <li key={subItem.path} className="admin-submenu-item">
                        <Link
                          to={subItem.path}
                          className={`admin-submenu-link ${location.pathname === subItem.path ? 'active' : ''}`}
                          onClick={closeSidebar}
                        >
                          {subItem.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-main-content">
        <header className="admin-header">
          <div className="admin-header-left">
            <button 
              className="admin-mobile-menu-button"
              onClick={toggleSidebar}
              aria-label="Toggle sidebar"
            >
              <FiMenu />
            </button>
            <h1 className="admin-page-title">Admin Dashboard</h1>
          </div>

          <div className="admin-header-right">
            <div className="admin-user-info">
              <div className="admin-user-avatar">
                {admin.name ? admin.name.charAt(0).toUpperCase() : 'A'}
              </div>
              <span className="admin-user-name">{admin.name || 'Admin'}</span>
            </div>
            <button 
              className="admin-logout-button"
              onClick={handleLogout}
              aria-label="Logout"
            >
              <FiLogOut />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <div className="admin-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
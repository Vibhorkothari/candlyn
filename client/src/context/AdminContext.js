import React, { createContext, useContext, useState, useEffect } from 'react';

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if admin is already logged in
    const token = localStorage.getItem('candlyn-admin-token');
    const adminData = localStorage.getItem('candlyn-admin-user');
    
    if (token && adminData) {
      setAdminUser(JSON.parse(adminData));
      setIsAuthenticated(true);
    }
    
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // In a real app, this would call your backend API
      if (email === 'admin@candlyn.com' && password === 'candlyn2025') {
        const adminData = {
          id: 1,
          name: 'Admin',
          email: 'admin@candlyn.com',
          role: 'admin'
        };
        
        const token = 'mock-admin-token-' + Date.now();
        
        localStorage.setItem('candlyn-admin-token', token);
        localStorage.setItem('candlyn-admin-user', JSON.stringify(adminData));
        
        setAdminUser(adminData);
        setIsAuthenticated(true);
        
        return { success: true };
      } else {
        return { success: false, error: 'Invalid credentials' };
      }
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  };

  const logout = () => {
    localStorage.removeItem('candlyn-admin-token');
    localStorage.removeItem('candlyn-admin-user');
    setAdminUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    isAuthenticated,
    adminUser,
    loading,
    login,
    logout
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiEye, FiEdit, FiTruck, FiRefreshCw, FiX, FiSearch, FiFilter } from 'react-icons/fi';
import { useNotification } from '../../context/NotificationContext';
import '../../styles/admin/AdminOrders.css';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [updating, setUpdating] = useState(false);
  
  const { showNotification } = useNotification();

  useEffect(() => {
    fetchOrders();
  }, [filterStatus]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchOrders = async () => {
    try {
      setLoading(true);
      // Mock data for now
      const mockOrders = [
        {
          _id: '1',
          orderNumber: 'ORD-001',
          customer: {
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+1 (555) 123-4567'
          },
          shippingAddress: {
            street: '123 Main St',
            city: 'New York',
            state: 'NY',
            zipCode: '10001',
            country: 'USA'
          },
          items: [
            {
              product: { name: 'Lavender Dreams' },
              quantity: 2,
              price: 29.99
            }
          ],
          total: 59.98,
          status: 'pending',
          paymentStatus: 'paid',
          createdAt: new Date().toISOString(),
          shippingMethod: 'standard'
        },
        {
          _id: '2',
          orderNumber: 'ORD-002',
          customer: {
            name: 'Jane Smith',
            email: 'jane@example.com',
            phone: '+1 (555) 987-6543'
          },
          shippingAddress: {
            street: '456 Oak Ave',
            city: 'Los Angeles',
            state: 'CA',
            zipCode: '90210',
            country: 'USA'
          },
          items: [
            {
              product: { name: 'Vanilla Sunset' },
              quantity: 1,
              price: 24.99
            }
          ],
          total: 24.99,
          status: 'processing',
          paymentStatus: 'paid',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          shippingMethod: 'express'
        }
      ];
      setOrders(mockOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
      showNotification('Failed to load orders', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowOrderModal(true);
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      setUpdating(true);
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setOrders(prev => prev.map(order => 
        order._id === orderId ? { ...order, status: newStatus } : order
      ));
      
      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder(prev => ({ ...prev, status: newStatus }));
      }
      
      showNotification('Order status updated successfully', 'success');
    } catch (error) {
      showNotification('Failed to update order status', 'error');
    } finally {
      setUpdating(false);
    }
  };

  const handleCloseModal = () => {
    setShowOrderModal(false);
    setSelectedOrder(null);
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !filterStatus || order.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#f59e0b';
      case 'processing': return '#3b82f6';
      case 'shipped': return '#10b981';
      case 'delivered': return '#059669';
      case 'cancelled': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="admin-orders">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
          <FiRefreshCw style={{ animation: 'spin 1s linear infinite', fontSize: '2rem', color: '#8B4513' }} />
          <span style={{ marginLeft: '1rem', fontSize: '1.125rem', color: '#6b7280' }}>Loading orders...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-orders">
      <div className="admin-orders-header">
        <div className="admin-orders-header-content">
          <div className="admin-orders-header-left">
            <h1>Orders</h1>
            <p>Manage customer orders and fulfillment</p>
          </div>
          <div className="admin-orders-header-right">
            <button 
              onClick={fetchOrders}
              className="admin-refresh-button"
              disabled={loading}
            >
              <FiRefreshCw className={loading ? 'spinning' : ''} />
              Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="admin-orders-content">
        <div className="admin-orders-filters">
          <div className="admin-search-box">
            <FiSearch className="admin-search-icon" />
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="admin-search-input"
            />
          </div>

          <div className="admin-filter-group">
            <FiFilter className="admin-filter-icon" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="admin-filter-select"
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="admin-orders-table-container">
          <table className="admin-orders-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <motion.tr 
                  key={order._id}
                  className="admin-order-row"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <td>
                    <div className="admin-order-number">{order.orderNumber}</div>
                  </td>
                  <td>
                    <div className="admin-order-customer">
                      <div className="admin-order-customer-name">{order.customer.name}</div>
                      <div className="admin-order-customer-email">{order.customer.email}</div>
                    </div>
                  </td>
                  <td>
                    <div className="admin-order-items">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </div>
                  </td>
                  <td>
                    <div className="admin-order-total">{formatCurrency(order.total)}</div>
                  </td>
                  <td>
                    <span 
                      className="admin-order-status"
                      style={{ backgroundColor: getStatusColor(order.status) }}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <div className="admin-order-date">{formatDate(order.createdAt)}</div>
                  </td>
                  <td>
                    <div className="admin-order-actions">
                      <button 
                        onClick={() => handleViewOrder(order)}
                        className="admin-action-button view"
                        title="View Order"
                      >
                        <FiEye />
                      </button>
                      <button 
                        onClick={() => handleUpdateStatus(order._id, 'processing')}
                        className="admin-action-button process"
                        title="Mark as Processing"
                        disabled={updating}
                      >
                        <FiEdit />
                      </button>
                      <button 
                        onClick={() => handleUpdateStatus(order._id, 'shipped')}
                        className="admin-action-button ship"
                        title="Mark as Shipped"
                        disabled={updating}
                      >
                        <FiTruck />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>

          {filteredOrders.length === 0 && (
            <div className="admin-no-orders">
              <div className="admin-no-orders-icon">📦</div>
              <h3>No orders found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>

      {/* Order Detail Modal */}
      {showOrderModal && selectedOrder && (
        <div className="admin-order-modal-overlay" onClick={handleCloseModal}>
          <motion.div 
            className="admin-order-modal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-order-modal-header">
              <h2>Order Details - {selectedOrder.orderNumber}</h2>
              <button onClick={handleCloseModal} className="admin-modal-close">
                <FiX />
              </button>
            </div>

            <div className="admin-order-modal-content">
              <div className="admin-order-detail-section">
                <h3>Customer Information</h3>
                <div className="admin-order-detail-info">
                  <div><strong>Name:</strong> {selectedOrder.customer.name}</div>
                  <div><strong>Email:</strong> {selectedOrder.customer.email}</div>
                  <div><strong>Phone:</strong> {selectedOrder.customer.phone}</div>
                </div>
              </div>

              <div className="admin-order-detail-section">
                <h3>Shipping Address</h3>
                <div className="admin-order-detail-info">
                  <div>{selectedOrder.shippingAddress.street}</div>
                  <div>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zipCode}</div>
                  <div>{selectedOrder.shippingAddress.country}</div>
                </div>
              </div>

              <div className="admin-order-detail-section">
                <h3>Order Items</h3>
                <div className="admin-order-items-list">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="admin-order-item-detail">
                      <div className="admin-order-item-name">{item.product.name}</div>
                      <div className="admin-order-item-quantity">Qty: {item.quantity}</div>
                      <div className="admin-order-item-price">{formatCurrency(item.price)}</div>
                    </div>
                  ))}
                </div>
                <div className="admin-order-total-detail">
                  <strong>Total: {formatCurrency(selectedOrder.total)}</strong>
                </div>
              </div>

              <div className="admin-order-detail-section">
                <h3>Order Status</h3>
                <div className="admin-order-status-actions">
                  <button 
                    onClick={() => handleUpdateStatus(selectedOrder._id, 'processing')}
                    className="admin-status-button processing"
                    disabled={updating}
                  >
                    Mark as Processing
                  </button>
                  <button 
                    onClick={() => handleUpdateStatus(selectedOrder._id, 'shipped')}
                    className="admin-status-button shipped"
                    disabled={updating}
                  >
                    Mark as Shipped
                  </button>
                  <button 
                    onClick={() => handleUpdateStatus(selectedOrder._id, 'delivered')}
                    className="admin-status-button delivered"
                    disabled={updating}
                  >
                    Mark as Delivered
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
import React, { useState, useEffect, useCallback } from 'react';
import { orderAPI } from '../../services/api';
import Pagination from '../common/Pagination';
import LoadingSpinner from '../common/LoadingSpinner';
import Notification from '../common/Notification';
import './OrderList.css';

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [notification, setNotification] = useState(null);
  const itemsPerPage = 10;

  const fetchOrders = useCallback(async (page = 1) => {
    if (!user) {
      setNotification({
        message: 'Veuillez vous connecter pour voir vos commandes.',
        type: 'warning'
      });
      return;
    }

    try {
      setLoading(true);
      setError('');
      const response = await orderAPI.getAllOrders(page, itemsPerPage);
      setOrders(response.data.content);
      setTotalPages(response.data.totalPages);
      setCurrentPage(page);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Échec du chargement des commandes.';
      setError(errorMessage);
      setNotification({ message: errorMessage, type: 'error' });
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser && storedUser !== 'undefined') {
      setUser(JSON.parse(storedUser));
      fetchOrders();
    } else {
      setError('Veuillez vous connecter pour voir vos commandes.');
    }
  }, [fetchOrders]);

  const handlePageChange = (page) => {
    fetchOrders(page);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'pending';
      case 'processing':
        return 'processing';
      case 'completed':
        return 'completed';
      case 'cancelled':
        return 'cancelled';
      default:
        return '';
    }
  };

  if (!user) {
    return (
      <div className="order-list">
        <h2>Mes Commandes</h2>
        <p className="error-message">Veuillez vous connecter pour voir vos commandes.</p>
      </div>
    );
  }

  return (
    <div className="order-list">
      <h2>Mes Commandes</h2>

      {loading ? (
        <div className="loading-container">
          <LoadingSpinner />
        </div>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : orders.length === 0 ? (
        <p className="empty-message">Vous n'avez pas encore de commandes.</p>
      ) : (
        <div className="order-grid">
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <span className="order-id">Commande #{order.id}</span>
                <span className="order-date">{formatDate(order.orderDate)}</span>
                <span className={`order-status ${getStatusClass(order.status)}`}>
                  {order.status}
                </span>
              </div>

              <div className="order-items">
                {order.items.map(item => (
                  <div key={item.id} className="order-item">
                    <img
                      src={item.product.imageUrl || '/placeholder.jpg'}
                      alt={item.product.name}
                      className="item-image"
                    />
                    <div className="item-details">
                      <h4 className="item-name">{item.product.name}</h4>
                      <p className="item-price">{item.product.price}€</p>
                      <p className="item-quantity">Quantité: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-summary">
                <p className="total-amount">Total: {order.totalAmount}€</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
};

export default OrderList;

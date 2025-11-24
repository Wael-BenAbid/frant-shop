import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { cartAPI } from '../../services/api';
import Pagination from '../common/Pagination';
import LoadingSpinner from '../common/LoadingSpinner';
import Notification from '../common/Notification';
import './CartList.css';

const CartList = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [notification, setNotification] = useState(null);
  const itemsPerPage = 10;

  const fetchCartItems = useCallback(async (page = 1) => {
    try {
      setLoading(true);
      const response = await cartAPI.getAllCarts(page, itemsPerPage);
      setCartItems(response.data.content || []);
      setTotalPages(response.data.totalPages || 1);
      setCurrentPage(page);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Échec du chargement du panier.';
      setNotification({ message: errorMessage, type: 'error' });
      console.error('Error fetching cart items:', err);
      // Set empty array to prevent map error
      setCartItems([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (storedUser && storedUser !== 'undefined' && token) {
      setUser(JSON.parse(storedUser));
      fetchCartItems();
    } else {
      setNotification({
        message: 'Veuillez vous connecter pour voir votre panier.',
        type: 'warning'
      });
      setCartItems([]);
      setTotalPages(1);
    }
  }, [fetchCartItems]);

  const handlePageChange = useCallback((page) => {
    fetchCartItems(page);
  }, [fetchCartItems]);

  const updateQuantity = useCallback(async (itemId, newQuantity) => {
    try {
      await cartAPI.updateCart(itemId, { quantity: newQuantity });
      fetchCartItems(currentPage);
      setNotification({
        message: 'Quantité mise à jour avec succès.',
        type: 'success'
      });
    } catch (err) {
      setNotification({
        message: 'Échec de la mise à jour de la quantité.',
        type: 'error'
      });
    }
  }, [currentPage, fetchCartItems]);

  const removeFromCart = useCallback(async (itemId) => {
    try {
      await cartAPI.deleteCart(itemId);
      fetchCartItems(currentPage);
      setNotification({
        message: 'Article supprimé du panier.',
        type: 'success'
      });
    } catch (err) {
      setNotification({
        message: 'Échec de la suppression de l\'article.',
        type: 'error'
      });
    }
  }, [currentPage, fetchCartItems]);

  if (!user) {
    return (
      <div className="cart-list">
        <h2 className="cart-title">Mon Panier</h2>
        <p>Veuillez vous connecter pour voir votre panier.</p>
      </div>
    );
  }

  return (
    <div className="cart-list">
      <div className="cart-header">
        <h2 className="cart-title">Mon Panier</h2>
      </div>
      
      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div className="cart-items">
            {cartItems && cartItems.length > 0 ? (
              cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="item-details">
                    <img
                      src={item.product?.imageUrl || '/placeholder.jpg'}
                      alt={item.product?.name || 'Product'}
                      className="item-image"
                    />
                    <div className="item-info">
                      <h3 className="item-name">{item.product?.name || 'Unknown Product'}</h3>
                      <p className="item-price">{item.product?.price || 0}€</p>
                    </div>
                  </div>

                  <div className="item-actions">
                    <div className="quantity-controls">
                      <button
                        className="quantity-button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="quantity">{item.quantity || 1}</span>
                      <button
                        className="quantity-button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className="remove-button"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-cart-message">
                <p>Votre panier est vide pour le moment.</p>
              </div>
            )}
          </div>
          
          {cartItems && cartItems.length > 0 ? (
            <div className="cart-summary">
              <p className="total">
                Total: {cartItems.reduce((total, item) => total + ((item.product?.price || 0) * (item.quantity || 1)), 0).toFixed(2)}€
              </p>
              <button className="checkout-button">
                Procéder au paiement
              </button>
            </div>
          ) : (
            <div className="empty-cart">
              <p>Votre panier est vide</p>
              <Link to="/products" className="continue-shopping">
                Continuer vos achats
              </Link>
            </div>
          )}
          
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
      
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

export default CartList;

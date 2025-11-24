import React, { useState, useEffect } from 'react';
import { productAPI, cartAPI } from '../../services/api';
import Pagination from '../common/Pagination';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);
  const [notification, setNotification] = useState(null); // ✅ ajouté pour éviter les erreurs
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser && storedUser !== 'undefined') {
      setUser(JSON.parse(storedUser));
    }
    // Always fetch products, regardless of authentication
    fetchProducts();
  }, []);

  const fetchProducts = async (page = 1) => {
    try {
      setError('');
      // Try to fetch products - if no auth, it will fail gracefully
      const response = await productAPI.getAllProducts(page, itemsPerPage);
      setProducts(response.data.content || []);
      setTotalPages(response.data.totalPages || 1);
      setCurrentPage(page);
    } catch (err) {
      // If 401/403, show products are not available without auth
      if (err.response?.status === 401 || err.response?.status === 403) {
        setError('Les produits nécessitent une authentification. Veuillez vous connecter.');
        setProducts([]);
        setTotalPages(1);
      } else {
        const errorMessage = err.response?.data?.message || 'Échec du chargement des produits.';
        setError(errorMessage);
        console.error('Error fetching products:', err);
        // Set empty array to prevent map error
        setProducts([]);
        setTotalPages(1);
      }
    }
  };

  const handlePageChange = (page) => {
    fetchProducts(page);
  };

  const addToCart = async (productId) => {
    if (!user) {
      setNotification({
        message: 'Veuillez vous connecter pour ajouter des produits au panier.',
        type: 'warning'
      });
      return;
    }

    try {
      setError('');
      await cartAPI.addToCart(productId);
      setNotification({
        message: 'Produit ajouté au panier avec succès !',
        type: 'success'
      });
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Échec de l\'ajout au panier.';
      setError(errorMessage);
      setNotification({ message: errorMessage, type: 'error' });
      console.error('Error adding to cart:', err);
    }
  };

  return (
    <div className="product-list-container">
      <h2>Products</h2>

      {/* ✅ Affichage des messages */}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {notification && (
        <p
          style={{
            color:
              notification.type === 'success'
                ? 'green'
                : notification.type === 'warning'
                ? 'orange'
                : 'red'
          }}
        >
          {notification.message}
        </p>
      )}

      <div className="products-grid">
        {products && products.length > 0 ? (
          products.map((product) => (
            <div key={product.id} className="product-card">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <p>Category: {product.category?.name || product.category || 'N/A'}</p>
              <p className="product-price">Price: ${product.price}</p>
              <p>Stock: {product.stock}</p>
              <button
                className={`add-to-cart-btn ${user ? 'primary-button' : 'secondary-button'}`}
                onClick={() => user ? addToCart(product.id) : window.location.href = '/login'}
              >
                {user ? 'Add to Cart' : 'Se connecter pour ajouter au panier'}
              </button>
            </div>
          ))
        ) : (
          <div className="no-products">
            <p>No products available at the moment.</p>
          </div>
        )}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      <style>{`
        .product-list-container {
          padding: 2rem;
        }

        h2 {
          text-align: center;
          margin-bottom: 2rem;
          color: #2c3e50;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2rem;
          padding: 1rem;
        }

        .product-card {
          background: white;
          border-radius: 8px;
          padding: 1.5rem;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }

        .product-name {
          font-size: 1.2rem;
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .product-description {
          color: #7f8c8d;
          margin-bottom: 1rem;
          flex-grow: 1;
        }

        .product-price {
          font-size: 1.25rem;
          font-weight: bold;
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .add-to-cart-btn {
          width: 100%;
          padding: 0.8rem;
          font-size: 1rem;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          margin-top: 0.5rem;
        }

        .primary-button {
          background-color: #4CAF50;
          color: white;
        }

        .primary-button:hover {
          background-color: #45a049;
        }

        .secondary-button {
          background-color: #2196F3;
          color: white;
        }

        .secondary-button:hover {
          background-color: #0b7dda;
        }

        .no-products {
          grid-column: 1 / -1;
          text-align: center;
          padding: 2rem;
          color: #7f8c8d;
          font-size: 1.1rem;
        }

        @media (max-width: 768px) {
          .product-list-container {
            padding: 1rem;
          }

          .products-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductList;

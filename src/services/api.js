import axios from 'axios';
import { getKeycloak } from '../keycloak';

const API_BASE_URL = 'http://localhost:8085';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add Keycloak token to requests if available
api.interceptors.request.use(
  (config) => {
    // First try to get token from localStorage (custom login)
    let token = localStorage.getItem('token');

    // If no token in localStorage, try Keycloak
    if (!token) {
      const keycloak = getKeycloak();
      token = keycloak?.token;
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      // If no token available, redirect to login
      if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/api/users/register', userData),
  login: (credentials) => api.post('/api/users/login', credentials),
  getUserDetails: (username) => api.get(`/api/users/details/${username}`),
};

// Product API
export const productAPI = {
  getAllProducts: (page = 1, size = 10) => api.get(`/api/products?page=${page-1}&size=${size}`),
  getProductById: (id) => api.get(`/api/products/${id}`),
  createProduct: (product) => api.post('/api/products', product),
  updateProduct: (id, product) => api.put(`/api/products/${id}`, product),
  deleteProduct: (id) => api.delete(`/api/products/${id}`),
};

// Cart API
export const cartAPI = {
  getAllCarts: (page = 1, size = 10) => api.get(`/api/cart?page=${page-1}&size=${size}`),
  getCartById: (id) => api.get(`/api/cart/${id}`),
  createCart: (cart) => api.post('/api/cart', cart),
  updateCart: (id, cart) => api.put(`/api/cart/${id}`, cart),
  deleteCart: (id) => api.delete(`/api/cart/${id}`),
  addToCart: (productId) => api.post('/api/cart/add', { productId }),
};

// Order API
export const orderAPI = {
  getAllOrders: (page = 1, size = 10) => api.get(`/api/orders?page=${page-1}&size=${size}`),
  getOrderById: (id) => api.get(`/api/orders/${id}`),
  createOrder: (order) => api.post('/api/orders', order),
  updateOrder: (id, order) => api.put(`/api/orders/${id}`, order),
  deleteOrder: (id) => api.delete(`/api/orders/${id}`),
};

export default api;

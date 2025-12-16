import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

export const getProducts = () => api.get('/products');
export const getProduct = (id) => api.get(`/products/${id}`); // Correct function
export const getCart = () => api.get('/cart');
export const addToCart = (productId) => api.post('/cart/add', { productId });
export const updateCartItem = (productId, quantity) => api.put(`/cart/update/${productId}`, { quantity });
export const removeFromCart = (productId) => api.delete(`/cart/remove/${productId}`);
export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);
export const getOrders = () => api.get('/orders');
export const createOrder = () => api.post('/orders');
export const createPaymentIntent = () => api.post('/payment/intent');

export default api;
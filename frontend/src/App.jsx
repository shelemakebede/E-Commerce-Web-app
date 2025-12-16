import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import ProductDetails from './pages/ProductDetails/ProductDetails';
import Cart from './components/Cart/Cart';
import Footer from './components/Footer/Footer';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import Orders from './pages/Orders/Orders';
import { getCart, addToCart } from './services/api';

function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState({ items: [] });
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    console.log('App useEffect triggered at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }));
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
      fetchCart();
    }
  }, []);

  const fetchCart = async () => {
    try {
      const response = await getCart();
      setCart(response.data);
      console.log('Cart fetched at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }), response.data);
    } catch (err) {
      console.error('Error fetching cart:', err);
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      const response = await addToCart(productId, 1);
      setCart(response.data);
      console.log('Added to cart at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }), response.data);
    } catch (err) {
      console.error('Error adding to cart:', err);
      if (err.response?.status === 401) {
        console.log('Redirecting to /login due to 401 at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }));
        navigate('/login');
      }
    }
  };

  const handleLogin = (userData, token) => {
    setUser(userData);
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    fetchCart();
    console.log('Logged in, navigating to / at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }));
    navigate('/');
  };

  const handleLogout = () => {
    setUser(null);
    setCart({ items: [] });
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    console.log('Logged out, navigating to / at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }));
    navigate('/');
  };

  const logRoute = (path) => {
    if (location.pathname === path || location.pathname.startsWith(path.replace(':id', ''))) {
      console.log(`Rendering route: ${path} at:`, new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }));
    }
  };

  console.log('Rendering App, current path:', location.pathname, 'at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }));

  return (
    <div>
      <Header
        cartCount={cart.items.reduce((sum, item) => sum + item.quantity, 0)}
        setSearchQuery={setSearchQuery}
        setCategory={setCategory}
        user={user}
        onLogout={handleLogout}
      />
      <div className="container">
        <Routes>
          {logRoute('/')}
          <Route
            path="/"
            element={<Home addToCart={handleAddToCart} searchQuery={searchQuery} category={category} />}
          />
          {logRoute('/product/:id')}
          <Route path="/product/:id" element={<ProductDetails addToCart={handleAddToCart} />} />
          {logRoute('/cart')}
          <Route
            path="/cart"
            element={<Cart cart={cart} setCart={setCart} />}
          />
          {logRoute('/login')}
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          {logRoute('/register')}
          <Route path="/register" element={<Register onRegister={handleLogin} />} />
          {logRoute('/orders')}
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../SearchBar/SearchBar';
import './Header.css';

function Header({ cartCount, setSearchQuery, setCategory, user, onLogout }) {
  const categories = ['All', 'Electronics', 'Clothing'];

  return (
    <nav className="header-nav">
      <div className="header-content">
        <h1 className="logo">BigShop</h1>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/cart">Cart ({cartCount})</Link></li>
          {user ? (
            <>
              <li><Link to="/orders">Orders</Link></li>
              <li><span>Welcome, {user.name}</span></li>
              <li><button onClick={onLogout}>Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </>
          )}
        </ul>
        <div className="header-controls">
          <SearchBar setSearchQuery={setSearchQuery} />
          <select onChange={(e) => setCategory(e.target.value)} className="category-select">
            {categories.map((cat) => (
              <option key={cat} value={cat === 'All' ? '' : cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>
    </nav>
  );
}

export default Header;
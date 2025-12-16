import React from 'react';
import './SearchBar.css';

function SearchBar({ setSearchQuery }) {
  return (
    <input
      type="text"
      placeholder="Search products..."
      className="search-bar"
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  );
}

export default SearchBar;
import React, { useState, useEffect } from 'react';
import ProductCard from '../../components/ProductCard/ProductCard';
import { getProducts } from '../../services/api';
import './Home.css';

function Home({ addToCart, searchQuery, category }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        console.log('Fetching products with search:', searchQuery, 'category:', category, 'at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }));
        const response = await getProducts(searchQuery, category);
        console.log('Products fetched:', response.data, 'at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }));
        setProducts(response.data);
      } catch (err) {
        console.error('Error fetching products:', err, 'at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }));
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [searchQuery, category]);

  return (
    <div className="home">
      <div className="hero">
        <p>Shop the latest in electronics, clothing, and more!</p>
      </div>
      <div className="product-grid">
        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <p>No products found. Please try a different search or category.</p>
        ) : (
          products.map((product) => (
            <ProductCard key={product._id} product={product} addToCart={addToCart} />
          ))
        )}
      </div>
    </div>
  );
}

export default Home;
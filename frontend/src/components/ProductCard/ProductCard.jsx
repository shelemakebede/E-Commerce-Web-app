import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductCard.css';

function ProductCard({ product, addToCart }) {
  const navigate = useNavigate();

  const handleAddToCart = () => {
    addToCart(product._id);
  };

  console.log('ProductCard data at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }), { name: product.name, image: product.image, hasImage: !!product.image });

  return (
    <div className="product-card" onClick={() => navigate(`/product/${product._id}`)}>
      <img src={product.image || 'https://via.placeholder.com/300'} alt={product.name} className="product-image" onError={(e) => { e.target.src = 'https://via.placeholder.com/300'; console.log('Image failed at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }), 'for', product.name); }} />
      <h3>{product.name}</h3>
      <p className="price">${product.price.toFixed(2)}</p>
      <button onClick={(e) => { e.stopPropagation(); handleAddToCart(); }}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
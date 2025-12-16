const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

router.get('/', async (req, res) => {
  const { search, category } = req.query;
  let query = {};

  if (search) {
    query.name = { $regex: search, $options: 'i' };
  }
  if (category) {
    query.category = category;
  }

  const products = await Product.find(query);
  console.log('Sending products at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }), products.map(p => ({ name: p.name, image: p.image })));
  res.json(products);
});

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    console.log('Sending product at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }), { name: product.name, image: product.image });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Seed products
const seedProducts = async () => {
  console.log('Attempting to seed products at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }));
  try {
    await Product.deleteMany({});
    console.log('Deleted existing products at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }));

    const products = [
      {
        name: 'Wireless Headphones',
        description: 'High-quality wireless headphones with noise cancellation.',
        price: 99.99,
        category: 'Electronics',
        image: '/assets/wireless-headphones.jpg',
      },
      {
        name: 'Graphic T-Shirt',
        description: 'Stylish graphic t-shirt with unique design.',
        price: 19.99,
        category: 'Clothing',
        image: '/assets/graphic-t-shirt.jpg',
      },
      {
        name: 'Smart Watch',
        description: 'Smart watch with fitness tracking and notifications.',
        price: 149.99,
        category: 'Electronics',
        image: '/assets/smart-watch.jpg',
      },
      {
        name: 'Sneakers',
        description: 'Comfortable sneakers for everyday wear.',
        price: 49.99,
        category: 'Footwear',
        image: '/assets/sneakers.jpg',
      },
    ];

    await Product.insertMany(products);
    console.log('Products seeded with images at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }), products.map(p => p.image));
  } catch (err) {
    console.error('Seeding failed at:', new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }), err);
  }
};

// Manually trigger seeding on server start
seedProducts();

module.exports = router;
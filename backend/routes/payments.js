const express = require('express');
const router = express.Router();
const Stripe = require('stripe');
const Cart = require('../models/Cart');
const authMiddleware = require('../middleware/auth');

const stripe = new Stripe('your_stripe_secret_key'); // Replace with your Stripe secret key

router.post('/create-payment-intent', authMiddleware, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.userId }).populate('items.productId');
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    const total = cart.items.reduce((sum, item) => sum + item.productId.price * item.quantity, 0);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100), // Convert to cents
      currency: 'usd',
      metadata: { userId: req.userId.toString() },
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    console.error('Error creating payment intent:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { updateCartItem, removeFromCart, createOrder, createPaymentIntent } from '../../services/api';
import './Cart.css';

const stripePromise = loadStripe('your_stripe_publishable_key'); // Replace with your Stripe publishable key

function CheckoutForm({ setCart, navigate }) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = React.useState(null);
  const [processing, setProcessing] = React.useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setProcessing(true);

    try {
      const response = await createPaymentIntent();
      const { clientSecret } = response.data;

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
      });

      if (result.error) {
        setError(result.error.message);
        setProcessing(false);
      } else if (result.paymentIntent.status === 'succeeded') {
        await createOrder();
        setCart({ items: [] });
        navigate('/orders');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Payment failed');
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <CardElement />
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={processing || !stripe || !elements}>
        {processing ? 'Processing...' : 'Pay Now'}
      </button>
    </form>
  );
}

function Cart({ cart, setCart }) {
  const navigate = useNavigate();
  const total = cart.items.reduce((sum, item) => sum + item.productId.price * item.quantity, 0);

  const handleUpdateQuantity = async (productId, quantity) => {
    try {
      const response = await updateCartItem(productId, quantity);
      setCart(response.data);
    } catch (err) {
      console.error('Error updating cart:', err);
    }
  };

  const handleRemove = async (productId) => {
    try {
      const response = await removeFromCart(productId);
      setCart(response.data);
    } catch (err) {
      console.error('Error removing from cart:', err);
    }
  };

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      <p className="instructions">Review your items below. Adjust quantities or remove items as needed. When ready, enter your payment details to complete the order.</p>
      {cart.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.items.map((item) => (
            <div key={item.productId._id} className="cart-item">
              <img src={item.productId.image} alt={item.productId.name} className="cart-item-image" />
              <span>{item.productId.name} (${item.productId.price.toFixed(2)} x {item.quantity})</span>
              <div className="cart-controls">
                <button onClick={() => handleUpdateQuantity(item.productId._id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleUpdateQuantity(item.productId._id, item.quantity + 1)}>+</button>
                <button onClick={() => handleRemove(item.productId._id)}>Remove</button>
              </div>
            </div>
          ))}
          <h3>Total: ${total.toFixed(2)}</h3>
          <Elements stripe={stripePromise}>
            <CheckoutForm setCart={setCart} navigate={navigate} />
          </Elements>
          <p className="instructions">After payment, your order will be processed, and you'll be redirected to the Orders page to view your purchase history.</p>
        </>
      )}
    </div>
  );
}

export default Cart;
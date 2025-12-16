import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Bigshop Store</h3>
          <p>Your one-stop shop for electronics, clothing, and more.</p>
        </div>
        <div className="footer-section">
          <h3>Links</h3>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/terms">Terms of Service</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: shelemakebede05@gmail.com</p>
          <p>Phone: +251948325511</p>
        </div>
      </div>
      <p className="footer-bottom">© 2025 Bigshop Store. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
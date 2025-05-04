import { useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would call an API to add the email to a newsletter
    alert(`Thank you for subscribing with ${email}!`);
    setEmail('');
  };

  return (
    <footer className="bg-dark text-white pt-5 pb-4">
      <div className="container">
        <div className="row">
          {/* Company Info */}
          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <h5 className="text-uppercase mb-4">ChemShop</h5>
            <p className="mb-4">
              Your trusted source for quality chemicals and laboratory supplies.
              We provide products that meet the highest industry standards.
            </p>
            <div className="mt-4">
              <a href="https://facebook.com" className="text-white me-3 fs-5">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://twitter.com" className="text-white me-3 fs-5">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="https://linkedin.com" className="text-white me-3 fs-5">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="https://instagram.com" className="text-white fs-5">
                <i className="bi bi-instagram"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <h5 className="text-uppercase mb-4">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/" className="text-white text-decoration-none">Home</Link>
              </li>
              <li className="mb-2">
                <Link to="/shop" className="text-white text-decoration-none">Shop</Link>
              </li>
              <li className="mb-2">
                <Link to="/about" className="text-white text-decoration-none">About Us</Link>
              </li>
              <li className="mb-2">
                <Link to="/contact" className="text-white text-decoration-none">Contact</Link>
              </li>
              <li className="mb-2">
                <Link to="/faq" className="text-white text-decoration-none">FAQs</Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <h5 className="text-uppercase mb-4">Customer Service</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/shipping" className="text-white text-decoration-none">Shipping Policy</Link>
              </li>
              <li className="mb-2">
                <Link to="/returns" className="text-white text-decoration-none">Returns & Refunds</Link>
              </li>
              <li className="mb-2">
                <Link to="/privacy" className="text-white text-decoration-none">Privacy Policy</Link>
              </li>
              <li className="mb-2">
                <Link to="/terms" className="text-white text-decoration-none">Terms & Conditions</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <h5 className="text-uppercase mb-4">Newsletter</h5>
            <p>Stay updated with our latest products and offers</p>
            <form onSubmit={handleSubmit}>
              <div className="input-group mb-3">
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="Your email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button className="btn btn-primary" type="submit">
                  Subscribe
                </button>
              </div>
            </form>
            <p>
              <i className="bi bi-telephone-fill me-2"></i>
              +1 (123) 456-7890
            </p>
            <p>
              <i className="bi bi-envelope-fill me-2"></i>
              info@chemshop.com
            </p>
          </div>
        </div>

        <hr className="my-4" />
        
        {/* Copyright */}
        <div className="row align-items-center">
          <div className="col-md-7 col-lg-8">
            <p>
              © 2025 ChemShop. All rights reserved.
            </p>
          </div>
          <div className="col-md-5 col-lg-4">
            <div className="text-center text-md-end">
              <img src="/payment-methods.png" alt="Payment Methods" height="30" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 
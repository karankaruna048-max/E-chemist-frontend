import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const Cart = () => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    calculateTotal 
  } = useCart();
  
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const [discount, setDiscount] = useState(0);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    
    // Reset messages
    setCouponError('');
    setCouponSuccess('');
    
    // Simple coupon code validation
    switch (couponCode.toUpperCase()) {
      case 'CHEM10':
        setDiscount(10);
        setCouponSuccess('10% discount applied successfully!');
        break;
      case 'CHEM20':
        setDiscount(20);
        setCouponSuccess('20% discount applied successfully!');
        break;
      case 'FREESHIP':
        setCouponSuccess('Free shipping coupon applied successfully!');
        break;
      default:
        setCouponError('Invalid coupon code. Please try again.');
        setDiscount(0);
        break;
    }
  };

  const getSubtotal = () => {
    return calculateTotal();
  };

  const getDiscountAmount = () => {
    return (getSubtotal() * discount) / 100;
  };

  const getShippingCost = () => {
    // Free shipping for orders over $100 or if FREESHIP coupon is applied
    if (getSubtotal() > 100 || couponSuccess.includes('Free shipping')) {
      return 0;
    }
    return 10; // Standard shipping cost
  };

  const getFinalTotal = () => {
    return getSubtotal() - getDiscountAmount() + getShippingCost();
  };

  if (cart.length === 0) {
    return (
      <div className="container py-5">
        <div className="text-center py-5">
          <div className="display-1 text-muted mb-4">
            <i className="bi bi-cart-x"></i>
          </div>
          <h2 className="mb-4">Your cart is empty</h2>
          <p className="lead mb-4">
            Looks like you haven't added any products to your cart yet.
          </p>
          <Link to="/shop" className="btn btn-primary btn-lg">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h1 className="mb-4">Your Shopping Cart</h1>
      
      <div className="row">
        {/* Cart Items */}
        <div className="col-lg-8">
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr>
                      <th scope="col">Product</th>
                      <th scope="col">Price</th>
                      <th scope="col">Quantity</th>
                      <th scope="col" className="text-end">Total</th>
                      <th scope="col"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map(item => (
                      <tr key={item.id}>
                        <td>
                          <div className="d-flex align-items-center">
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              className="me-3" 
                              style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                            />
                            <div>
                              <Link 
                                to={`/product/${item.id}`} 
                                className="text-decoration-none"
                              >
                                <h6 className="mb-0">{item.name}</h6>
                              </Link>
                              {item.hazardLevel && (
                                <span className={`badge bg-${
                                  item.hazardLevel === 'high' ? 'danger' : 
                                  item.hazardLevel === 'medium' ? 'warning' : 'info'
                                } mt-1`}>
                                  {item.hazardLevel.toUpperCase()} HAZARD
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td>${item.price.toFixed(2)}</td>
                        <td style={{ width: '150px' }}>
                          <div className="input-group input-group-sm">
                            <button 
                              className="btn btn-outline-secondary" 
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              -
                            </button>
                            <input 
                              type="number" 
                              className="form-control text-center"
                              value={item.quantity}
                              onChange={(e) => {
                                const val = parseInt(e.target.value);
                                if (!isNaN(val) && val > 0) {
                                  updateQuantity(item.id, val);
                                }
                              }}
                              min="1"
                            />
                            <button 
                              className="btn btn-outline-secondary" 
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="text-end fw-bold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </td>
                        <td>
                          <button 
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="d-flex flex-wrap justify-content-between align-items-center pt-3 border-top">
                <div className="mb-3 mb-md-0">
                  <button 
                    className="btn btn-outline-danger"
                    onClick={clearCart}
                  >
                    <i className="bi bi-trash me-2"></i>
                    Clear Cart
                  </button>
                </div>
                <div className="d-flex">
                  <Link to="/shop" className="btn btn-outline-secondary me-2">
                    <i className="bi bi-arrow-left me-2"></i>
                    Continue Shopping
                  </Link>
                  <Link to="/checkout" className="btn btn-primary">
                    <i className="bi bi-credit-card me-2"></i>
                    Proceed to Checkout
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Order Summary */}
        <div className="col-lg-4">
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Order Summary</h5>
            </div>
            <div className="card-body">
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span className="fw-bold">${getSubtotal().toFixed(2)}</span>
              </div>
              
              {discount > 0 && (
                <div className="d-flex justify-content-between mb-2 text-success">
                  <span>Discount ({discount}%):</span>
                  <span>-${getDiscountAmount().toFixed(2)}</span>
                </div>
              )}
              
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping:</span>
                <span>
                  {getShippingCost() === 0 ? (
                    <span className="badge bg-success">FREE</span>
                  ) : (
                    `$${getShippingCost().toFixed(2)}`
                  )}
                </span>
              </div>
              
              <hr />
              
              <div className="d-flex justify-content-between mb-4">
                <span className="fs-5">Total:</span>
                <span className="fs-5 fw-bold">${getFinalTotal().toFixed(2)}</span>
              </div>
              
              {/* Coupon Code */}
              <form onSubmit={handleApplyCoupon}>
                <div className="mb-3">
                  <label htmlFor="couponCode" className="form-label">Promo Code</label>
                  <div className="input-group mb-2">
                    <input 
                      type="text" 
                      className={`form-control ${couponError ? 'is-invalid' : ''} ${couponSuccess ? 'is-valid' : ''}`}
                      id="couponCode"
                      placeholder="Enter code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.trim())}
                    />
                    <button 
                      type="submit" 
                      className="btn btn-outline-primary"
                      disabled={!couponCode}
                    >
                      Apply
                    </button>
                  </div>
                  
                  {couponError && (
                    <div className="invalid-feedback d-block">{couponError}</div>
                  )}
                  
                  {couponSuccess && (
                    <div className="valid-feedback d-block">{couponSuccess}</div>
                  )}
                </div>
              </form>
              
              <div className="d-grid">
                <Link to="/checkout" className="btn btn-primary btn-lg">
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          </div>
          
          {/* Shipping Policy */}
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Shipping Policy</h5>
              <p className="card-text small mb-0">
                <i className="bi bi-info-circle me-2"></i>
                Free shipping on orders over $100. Standard shipping (5-7 business days) available for all other orders.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart; 
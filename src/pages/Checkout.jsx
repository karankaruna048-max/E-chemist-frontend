import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, calculateTotal, clearCart } = useCart();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    paymentMethod: 'credit',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    saveInfo: false
  });
  
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  
  // Calculate total and shipping cost
  const getSubtotal = () => calculateTotal();
  
  const getShippingCost = () => {
    return getSubtotal() > 100 ? 0 : 10;
  };
  
  const getTaxAmount = () => {
    // Simplified tax calculation (8% tax)
    return getSubtotal() * 0.08;
  };
  
  const getFinalTotal = () => {
    return getSubtotal() + getShippingCost() + getTaxAmount();
  };
  
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    
    // Clear errors for this field when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null
      });
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    
    // Required fields for shipping info
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State/Province is required';
    if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP/Postal code is required';
    
    // Credit card validation
    if (formData.paymentMethod === 'credit') {
      if (!formData.cardName.trim()) newErrors.cardName = 'Name on card is required';
      if (!formData.cardNumber.trim()) {
        newErrors.cardNumber = 'Card number is required';
      } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
        newErrors.cardNumber = 'Card number must be 16 digits';
      }
      if (!formData.expiryDate.trim()) {
        newErrors.expiryDate = 'Expiry date is required';
      } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiryDate)) {
        newErrors.expiryDate = 'Must be in MM/YY format';
      }
      if (!formData.cvv.trim()) {
        newErrors.cvv = 'CVV is required';
      } else if (!/^\d{3,4}$/.test(formData.cvv)) {
        newErrors.cvv = 'CVV must be 3 or 4 digits';
      }
    }
    
    return newErrors;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Simulate form submission
    setLoading(true);
    
    setTimeout(() => {
      // In a real application, you would send the form data and order details to your backend
      console.log('Order submitted', { formData, cart, total: getFinalTotal() });
      
      // Clear cart and redirect to success page
      clearCart();
      navigate('/order-success', { 
        state: { 
          orderId: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
          total: getFinalTotal() 
        } 
      });
    }, 1500);
  };
  
  // Redirect to shop if cart is empty
  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-warning">
          <h4>Your cart is empty</h4>
          <p>You need to add items to your cart before checkout.</p>
          <Link to="/shop" className="btn btn-primary">
            Go to Shop
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container py-5">
      <h1 className="mb-4">Checkout</h1>
      
      <div className="row">
        <div className="col-lg-8">
          <form onSubmit={handleSubmit}>
            {/* Shipping Information */}
            <div className="card shadow-sm mb-4">
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">Shipping Information</h5>
              </div>
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="firstName" className="form-label">First Name*</label>
                    <input 
                      type="text" 
                      className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                    />
                    {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                  </div>
                  
                  <div className="col-md-6">
                    <label htmlFor="lastName" className="form-label">Last Name*</label>
                    <input 
                      type="text" 
                      className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                    />
                    {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                  </div>
                  
                  <div className="col-md-6">
                    <label htmlFor="email" className="form-label">Email*</label>
                    <input 
                      type="email" 
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>
                  
                  <div className="col-md-6">
                    <label htmlFor="phone" className="form-label">Phone*</label>
                    <input 
                      type="tel" 
                      className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                    {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                  </div>
                  
                  <div className="col-12">
                    <label htmlFor="address" className="form-label">Address*</label>
                    <input 
                      type="text" 
                      className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Street address, apartment, suite, etc."
                    />
                    {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                  </div>
                  
                  <div className="col-md-5">
                    <label htmlFor="city" className="form-label">City*</label>
                    <input 
                      type="text" 
                      className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                    />
                    {errors.city && <div className="invalid-feedback">{errors.city}</div>}
                  </div>
                  
                  <div className="col-md-4">
                    <label htmlFor="state" className="form-label">State/Province*</label>
                    <input 
                      type="text" 
                      className={`form-control ${errors.state ? 'is-invalid' : ''}`}
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                    />
                    {errors.state && <div className="invalid-feedback">{errors.state}</div>}
                  </div>
                  
                  <div className="col-md-3">
                    <label htmlFor="zipCode" className="form-label">ZIP/Postal*</label>
                    <input 
                      type="text" 
                      className={`form-control ${errors.zipCode ? 'is-invalid' : ''}`}
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                    />
                    {errors.zipCode && <div className="invalid-feedback">{errors.zipCode}</div>}
                  </div>
                  
                  <div className="col-md-6">
                    <label htmlFor="country" className="form-label">Country*</label>
                    <select 
                      className="form-select"
                      id="country"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                    >
                      <option value="United States">United States</option>
                      <option value="Canada">Canada</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Australia">Australia</option>
                      <option value="Germany">Germany</option>
                      <option value="France">France</option>
                      <option value="Japan">Japan</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Payment Method */}
            <div className="card shadow-sm mb-4">
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">Payment Method</h5>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <div className="form-check mb-2">
                    <input 
                      className="form-check-input" 
                      type="radio"
                      name="paymentMethod"
                      id="creditCard"
                      value="credit"
                      checked={formData.paymentMethod === 'credit'}
                      onChange={handleInputChange}
                    />
                    <label className="form-check-label" htmlFor="creditCard">
                      Credit / Debit Card
                    </label>
                  </div>
                  
                  <div className="form-check mb-2">
                    <input 
                      className="form-check-input" 
                      type="radio"
                      name="paymentMethod"
                      id="paypal"
                      value="paypal"
                      checked={formData.paymentMethod === 'paypal'}
                      onChange={handleInputChange}
                    />
                    <label className="form-check-label" htmlFor="paypal">
                      PayPal
                    </label>
                  </div>
                  
                  <div className="form-check">
                    <input 
                      className="form-check-input" 
                      type="radio"
                      name="paymentMethod"
                      id="bankTransfer"
                      value="bank"
                      checked={formData.paymentMethod === 'bank'}
                      onChange={handleInputChange}
                    />
                    <label className="form-check-label" htmlFor="bankTransfer">
                      Bank Transfer
                    </label>
                  </div>
                </div>
                
                {/* Credit Card Details */}
                {formData.paymentMethod === 'credit' && (
                  <div className="row g-3 mt-2">
                    <div className="col-md-6">
                      <label htmlFor="cardName" className="form-label">Name on Card*</label>
                      <input 
                        type="text" 
                        className={`form-control ${errors.cardName ? 'is-invalid' : ''}`}
                        id="cardName"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleInputChange}
                      />
                      {errors.cardName && <div className="invalid-feedback">{errors.cardName}</div>}
                    </div>
                    
                    <div className="col-md-6">
                      <label htmlFor="cardNumber" className="form-label">Card Number*</label>
                      <input 
                        type="text" 
                        className={`form-control ${errors.cardNumber ? 'is-invalid' : ''}`}
                        id="cardNumber"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        placeholder="XXXX XXXX XXXX XXXX"
                      />
                      {errors.cardNumber && <div className="invalid-feedback">{errors.cardNumber}</div>}
                    </div>
                    
                    <div className="col-md-6">
                      <label htmlFor="expiryDate" className="form-label">Expiry Date*</label>
                      <input 
                        type="text" 
                        className={`form-control ${errors.expiryDate ? 'is-invalid' : ''}`}
                        id="expiryDate"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                      />
                      {errors.expiryDate && <div className="invalid-feedback">{errors.expiryDate}</div>}
                    </div>
                    
                    <div className="col-md-6">
                      <label htmlFor="cvv" className="form-label">CVV*</label>
                      <input 
                        type="text" 
                        className={`form-control ${errors.cvv ? 'is-invalid' : ''}`}
                        id="cvv"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        placeholder="XXX"
                      />
                      {errors.cvv && <div className="invalid-feedback">{errors.cvv}</div>}
                    </div>
                  </div>
                )}
                
                {/* PayPal Instructions */}
                {formData.paymentMethod === 'paypal' && (
                  <div className="alert alert-info mt-3">
                    <p className="mb-0">
                      <i className="bi bi-info-circle me-2"></i>
                      You will be redirected to PayPal to complete your payment after submitting this form.
                    </p>
                  </div>
                )}
                
                {/* Bank Transfer Instructions */}
                {formData.paymentMethod === 'bank' && (
                  <div className="alert alert-info mt-3">
                    <p className="mb-0">
                      <i className="bi bi-info-circle me-2"></i>
                      After submitting your order, you will receive bank transfer instructions via email. Your order will be processed once payment is received.
                    </p>
                  </div>
                )}
                
                <div className="form-check mt-4">
                  <input 
                    type="checkbox" 
                    className="form-check-input"
                    id="saveInfo"
                    name="saveInfo"
                    checked={formData.saveInfo}
                    onChange={handleInputChange}
                  />
                  <label className="form-check-label" htmlFor="saveInfo">
                    Save my information for future orders
                  </label>
                </div>
              </div>
            </div>
            
            {/* Order Note */}
            <div className="card shadow-sm mb-4">
              <div className="card-header bg-light">
                <h5 className="mb-0">Order Notes (Optional)</h5>
              </div>
              <div className="card-body">
                <textarea 
                  className="form-control" 
                  rows="3"
                  placeholder="Special instructions for delivery or any other notes..."
                ></textarea>
              </div>
            </div>
            
            {/* Submit Button (visible on mobile) */}
            <div className="d-grid d-lg-none mb-4">
              <button 
                type="submit" 
                className="btn btn-primary btn-lg"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Processing...
                  </>
                ) : (
                  'Place Order'
                )}
              </button>
            </div>
          </form>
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
              
              <div className="d-flex justify-content-between mb-2">
                <span>Tax (8%):</span>
                <span>${getTaxAmount().toFixed(2)}</span>
              </div>
              
              <hr />
              
              <div className="d-flex justify-content-between mb-4">
                <span className="fs-5">Total:</span>
                <span className="fs-5 fw-bold">${getFinalTotal().toFixed(2)}</span>
              </div>
              
              {/* Order Items Summary */}
              <div className="mb-4">
                <h6>Items ({cart.length})</h6>
                <ul className="list-group list-group-flush">
                  {cart.map(item => (
                    <li key={item.id} className="list-group-item d-flex justify-content-between px-0">
                      <div>
                        <span className="fw-bold">{item.quantity} x </span>
                        {item.name}
                        {item.hazardLevel === 'high' && (
                          <span className="badge bg-danger ms-1">HIGH</span>
                        )}
                      </div>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Safety Notice for Hazardous Materials */}
              {cart.some(item => item.hazardLevel === 'high') && (
                <div className="alert alert-warning mb-4">
                  <p className="mb-0 small">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    Your order contains hazardous materials that require special handling. Additional safety documentation will be included with your shipment.
                  </p>
                </div>
              )}
              
              {/* Terms Acceptance */}
              <div className="form-check mb-4">
                <input 
                  className="form-check-input" 
                  type="checkbox" 
                  id="termsAccepted"
                  required
                />
                <label className="form-check-label small" htmlFor="termsAccepted">
                  I agree to the <a href="#">Terms and Conditions</a>, <a href="#">Privacy Policy</a>, and <a href="#">Safety Guidelines</a>
                </label>
              </div>
              
              {/* Submit Button */}
              <div className="d-grid d-none d-lg-block">
                <button 
                  type="submit" 
                  form="checkoutForm"
                  className="btn btn-primary btn-lg"
                  disabled={loading}
                  onClick={handleSubmit}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Processing...
                    </>
                  ) : (
                    'Place Order'
                  )}
                </button>
              </div>
              
              <div className="text-center mt-3">
                <small className="text-muted">
                  <i className="bi bi-shield-check me-1"></i>
                  Secure checkout with SSL encryption
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout; 
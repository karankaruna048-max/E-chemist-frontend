import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const { orderId, total } = location.state || { orderId: null, total: 0 };
  
  // If accessed directly without going through checkout, redirect to home
  useEffect(() => {
    if (!orderId) {
      navigate('/');
    }
  }, [orderId, navigate]);
  
  if (!orderId) {
    return null; // Will redirect in useEffect
  }
  
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center p-5">
              <div className="display-1 text-success mb-4">
                <i className="bi bi-check-circle"></i>
              </div>
              
              <h1 className="mb-4">Order Confirmed!</h1>
              
              <p className="lead mb-4">
                Thank you for your purchase. Your order has been received and is now being processed.
              </p>
              
              <div className="alert alert-light mb-4">
                <div className="row mb-2">
                  <div className="col-6 text-start">Order Number:</div>
                  <div className="col-6 text-end fw-bold">{orderId}</div>
                </div>
                <div className="row">
                  <div className="col-6 text-start">Total Amount:</div>
                  <div className="col-6 text-end fw-bold">${total.toFixed(2)}</div>
                </div>
              </div>
              
              <p className="mb-4">
                A confirmation email has been sent to your email address with the order details.
              </p>
              
              {/* Next steps */}
              <div className="card bg-light mb-4">
                <div className="card-body">
                  <h5 className="card-title">What's Next?</h5>
                  <ul className="text-start mb-0">
                    <li>You will receive an email when your order ships</li>
                    <li>Expected delivery within 3-5 business days</li>
                    <li>For hazardous materials, special handling procedures apply</li>
                  </ul>
                </div>
              </div>
              
              <div className="alert alert-info mb-4">
                <p className="mb-0">
                  <i className="bi bi-info-circle me-2"></i>
                  If you have any questions about your order, please contact our customer service at <strong>support@chemshop.com</strong> or call <strong>(123) 456-7890</strong>.
                </p>
              </div>
              
              <div className="d-grid gap-2">
                <Link to="/" className="btn btn-primary btn-lg">
                  Continue Shopping
                </Link>
                <Link to="/account/orders" className="btn btn-outline-secondary">
                  View My Orders
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess; 
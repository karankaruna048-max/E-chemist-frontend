import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';

const CartModal = () => {
  const { 
    cart, 
    toggleCart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    calculateTotal 
  } = useCart();

  return (
    <div 
      className="modal fade show" 
      style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}
      onClick={toggleCart}
    >
      <div 
        className="modal-dialog modal-dialog-right modal-lg"
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-content h-100">
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">
              <i className="bi bi-cart3 me-2"></i>
              Your Shopping Cart
            </h5>
            <button 
              type="button" 
              className="btn-close btn-close-white" 
              onClick={toggleCart}
            ></button>
          </div>

          <div className="modal-body">
            {cart.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-cart-x display-1 text-muted"></i>
                <p className="mt-3">Your cart is empty</p>
                <button 
                  className="btn btn-outline-primary mt-3"
                  onClick={toggleCart}
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th></th>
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
                                className="me-2" 
                                style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                              />
                              <div>
                                <h6 className="mb-0">{item.name}</h6>
                                <small className="text-muted">{item.category}</small>
                              </div>
                            </div>
                          </td>
                          <td>${item.price.toFixed(2)}</td>
                          <td>
                            <div className="input-group input-group-sm" style={{ width: '120px' }}>
                              <button 
                                className="btn btn-outline-secondary" 
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >-</button>
                              <input 
                                type="number" 
                                className="form-control text-center"
                                value={item.quantity}
                                onChange={(e) => {
                                  const val = parseInt(e.target.value);
                                  if (!isNaN(val)) {
                                    updateQuantity(item.id, val);
                                  }
                                }}
                                min="1"
                              />
                              <button 
                                className="btn btn-outline-secondary" 
                                type="button"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >+</button>
                            </div>
                          </td>
                          <td>${(item.price * item.quantity).toFixed(2)}</td>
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

                <div className="d-flex justify-content-between mt-3">
                  <button 
                    className="btn btn-outline-danger"
                    onClick={clearCart}
                  >
                    Clear Cart
                  </button>
                  <div>
                    <h5>Total: ${calculateTotal().toFixed(2)}</h5>
                  </div>
                </div>
              </>
            )}
          </div>

          {cart.length > 0 && (
            <div className="modal-footer">
              <button 
                className="btn btn-secondary"
                onClick={toggleCart}
              >
                Continue Shopping
              </button>
              <Link 
                to="/checkout" 
                className="btn btn-primary"
                onClick={toggleCart}
              >
                Proceed to Checkout
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartModal; 
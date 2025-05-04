import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [addingToCart, setAddingToCart] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    setAddingToCart(true);
    
    // Simulate a slight delay to give feedback to the user
    setTimeout(() => {
      addToCart(product);
      setAddingToCart(false);
    }, 300);
  };

  return (
    <div className="card h-100 shadow-sm">
      {/* Product image with safety label */}
      <div className="position-relative">
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.image} 
            className="card-img-top" 
            alt={product.name} 
            style={{ height: '200px', objectFit: 'cover' }}
          />
        </Link>
        
        {/* Safety badge */}
        {product.hazardLevel && (
          <div className={`position-absolute top-0 start-0 m-2 badge bg-${
            product.hazardLevel === 'high' ? 'danger' : 
            product.hazardLevel === 'medium' ? 'warning' : 'info'
          }`}>
            {product.hazardLevel.toUpperCase()}
          </div>
        )}
        
        {/* Discount badge if available */}
        {product.discount > 0 && (
          <div className="position-absolute top-0 end-0 m-2 badge bg-danger">
            {product.discount}% OFF
          </div>
        )}
      </div>

      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Link 
            to={`/product/${product.id}`} 
            className="text-decoration-none"
          >
            <h5 className="card-title text-primary mb-0">{product.name}</h5>
          </Link>
          {product.inStock ? (
            <span className="badge bg-success">In Stock</span>
          ) : (
            <span className="badge bg-secondary">Out of Stock</span>
          )}
        </div>

        <p className="card-text text-muted small mb-2">
          {product.category}
        </p>
        
        <p className="card-text mb-3">
          {product.description.length > 80 
            ? `${product.description.substring(0, 80)}...` 
            : product.description}
        </p>
        
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              {product.discount > 0 ? (
                <div>
                  <span className="text-muted text-decoration-line-through me-2">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="fw-bold fs-5 text-danger">
                    ${product.price.toFixed(2)}
                  </span>
                </div>
              ) : (
                <span className="fw-bold fs-5">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>
            <button 
              className={`btn ${addingToCart ? 'btn-success' : 'btn-outline-primary'}`}
              onClick={handleAddToCart}
              disabled={!product.inStock || addingToCart}
            >
              {addingToCart ? (
                <>
                  <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                  Adding...
                </>
              ) : (
                <>
                  <i className="bi bi-cart-plus me-1"></i>
                  Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard; 
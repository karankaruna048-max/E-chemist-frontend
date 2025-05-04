import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import ProductCard from '../components/products/ProductCard';

// Mock data for demo
import { mockProducts } from '../data/mockData';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchProduct = () => {
      setLoading(true);
      
      // Simulate API call
      setTimeout(() => {
        // For demo purposes, we'll use mock data
        // In a real app, this would be an API call to fetch the product by ID
        const foundProduct = mockProducts.find(p => p.id === parseInt(id));
        
        if (foundProduct) {
          setProduct(foundProduct);
          
          // Find related products (same category)
          const related = mockProducts
            .filter(p => p.category === foundProduct.category && p.id !== foundProduct.id)
            .slice(0, 4);
            
          setRelatedProducts(related);
        }
        
        setLoading(false);
      }, 800);
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    
    setAdding(true);
    
    // Simulate network delay
    setTimeout(() => {
      addToCart(product, quantity);
      setAdding(false);
    }, 500);
  };

  // For demo, let's assume we have multiple images
  const productImages = product ? [
    'https://cdn.pixabay.com/photo/2017/01/31/09/30/chemical-2023875_640.jpg',
    'https://cdn.pixabay.com/photo/2017/01/31/09/30/chemical-2023875_640.jpg',
    'https://cdn.pixabay.com/photo/2017/01/31/09/30/chemical-2023875_640.jpg',
    'https://cdn.pixabay.com/photo/2017/01/31/09/30/chemical-2023875_640.jpg',
  ] : [];

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading product details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          <h4 className="alert-heading">Product Not Found!</h4>
          <p>The product you're looking for doesn't exist or has been removed.</p>
          <hr />
          <div className="d-flex gap-2">
            <button 
              className="btn btn-outline-primary"
              onClick={() => navigate(-1)}
            >
              Go Back
            </button>
            <Link to="/shop" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {/* Breadcrumbs */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
          <li className="breadcrumb-item"><Link to="/shop">Shop</Link></li>
          <li className="breadcrumb-item"><Link to={`/shop?category=${product.category}`}>{product.category}</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{product.name}</li>
        </ol>
      </nav>

      <div className="row">
        {/* Product Images */}
        <div className="col-lg-6 mb-4 mb-lg-0">
          <div className="card border-0">
            <div className="card-body p-0">
              <div className="position-relative mb-3">
                <img 
                  src={productImages[activeImage]} 
                  alt={product.name} 
                  className="img-fluid rounded" 
                />
                
                {/* Safety badge */}
                {product.hazardLevel && (
                  <div className={`position-absolute top-0 start-0 m-3 badge bg-${
                    product.hazardLevel === 'high' ? 'danger' : 
                    product.hazardLevel === 'medium' ? 'warning' : 'info'
                  } fs-6 py-2 px-3`}>
                    {product.hazardLevel.toUpperCase()} HAZARD
                  </div>
                )}
              </div>
              
              {/* Thumbnail images */}
              <div className="row g-2">
                {productImages.map((img, index) => (
                  <div key={index} className="col-3">
                    <img 
                      src={img} 
                      alt={`${product.name} - view ${index + 1}`} 
                      className={`img-thumbnail cursor-pointer ${activeImage === index ? 'border-primary' : ''}`}
                      onClick={() => setActiveImage(index)}
                      style={{ cursor: 'pointer' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Product Details */}
        <div className="col-lg-6">
          <h1 className="mb-2">{product.name}</h1>
          
          <div className="d-flex align-items-center mb-3">
            <span className="badge bg-primary me-2">{product.category}</span>
            <span className="badge bg-secondary me-2">{product.brand}</span>
            {product.inStock ? (
              <span className="badge bg-success">In Stock</span>
            ) : (
              <span className="badge bg-danger">Out of Stock</span>
            )}
          </div>
          
          <div className="mb-3">
            {product.discount > 0 ? (
              <div>
                <span className="text-muted text-decoration-line-through me-2 fs-5">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="fs-3 fw-bold text-danger">
                  ${product.price.toFixed(2)}
                </span>
                <span className="badge bg-danger ms-2">
                  {product.discount}% OFF
                </span>
              </div>
            ) : (
              <span className="fs-3 fw-bold">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>
          
          <p className="mb-4 lead">
            {product.description}
          </p>
          
          {/* Add to cart section */}
          <div className="card mb-4">
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-4">
                  <label htmlFor="quantity" className="form-label">Quantity</label>
                  <div className="input-group">
                    <button 
                      className="btn btn-outline-secondary" 
                      type="button"
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    >
                      -
                    </button>
                    <input 
                      type="number" 
                      id="quantity"
                      className="form-control text-center"
                      value={quantity}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        if (!isNaN(val) && val > 0) {
                          setQuantity(val);
                        }
                      }}
                      min="1"
                    />
                    <button 
                      className="btn btn-outline-secondary" 
                      type="button"
                      onClick={() => setQuantity(q => q + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="col-md-8">
                  <label className="form-label d-block">&nbsp;</label>
                  <button 
                    className="btn btn-primary w-100"
                    onClick={handleAddToCart}
                    disabled={!product.inStock || adding}
                  >
                    {adding ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Adding to Cart...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-cart-plus me-2"></i>
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Information Tabs */}
          <ul className="nav nav-tabs mb-3">
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'description' ? 'active' : ''}`}
                onClick={() => setActiveTab('description')}
              >
                Description
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'specifications' ? 'active' : ''}`}
                onClick={() => setActiveTab('specifications')}
              >
                Specifications
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'safety' ? 'active' : ''}`}
                onClick={() => setActiveTab('safety')}
              >
                Safety Data
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                Reviews
              </button>
            </li>
          </ul>
          
          <div className="tab-content">
            {/* Description Tab */}
            <div className={`tab-pane fade ${activeTab === 'description' ? 'show active' : ''}`}>
              <p>
                {product.description} This high-quality product is manufactured to meet the highest industry standards 
                and is suitable for a wide range of applications in research, industry, and education.
              </p>
              <p>
                All our chemicals undergo rigorous quality control testing to ensure consistency and purity.
                Each batch is analyzed and certified before shipping.
              </p>
            </div>
            
            {/* Specifications Tab */}
            <div className={`tab-pane fade ${activeTab === 'specifications' ? 'show active' : ''}`}>
              <div className="table-responsive">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <th scope="row">Chemical Name</th>
                      <td>{product.name}</td>
                    </tr>
                    <tr>
                      <th scope="row">Purity</th>
                      <td>99% (Analytical Grade)</td>
                    </tr>
                    <tr>
                      <th scope="row">CAS Number</th>
                      <td>1310-73-2</td>
                    </tr>
                    <tr>
                      <th scope="row">Molecular Formula</th>
                      <td>NaOH</td>
                    </tr>
                    <tr>
                      <th scope="row">Molecular Weight</th>
                      <td>40.00 g/mol</td>
                    </tr>
                    <tr>
                      <th scope="row">Form</th>
                      <td>Solid / Pellets</td>
                    </tr>
                    <tr>
                      <th scope="row">Storage Temperature</th>
                      <td>Room temperature</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            {/* Safety Tab */}
            <div className={`tab-pane fade ${activeTab === 'safety' ? 'show active' : ''}`}>
              <div className="alert alert-danger mb-3">
                <h5 className="alert-heading"><i className="bi bi-exclamation-triangle-fill me-2"></i>Hazard Information</h5>
                <p className="mb-0">
                  This product contains chemicals that may be harmful if mishandled. Please read the Safety Data Sheet (SDS)
                  carefully before handling.
                </p>
              </div>
              
              <h5>Hazard Statements</h5>
              <ul>
                <li>Causes severe skin burns and eye damage</li>
                <li>May be corrosive to metals</li>
                <li>Harmful if swallowed</li>
              </ul>
              
              <h5>Precautionary Statements</h5>
              <ul>
                <li>Wear protective gloves/protective clothing/eye protection/face protection</li>
                <li>Do not breathe dust/fume/gas/mist/vapors/spray</li>
                <li>IF IN EYES: Rinse cautiously with water for several minutes. Remove contact lenses, if present and easy to do. Continue rinsing</li>
                <li>Store locked up and keep out of reach of children</li>
              </ul>
              
              <div className="d-grid gap-2 col-lg-6 mx-auto mt-3">
                <a 
                  href="#" 
                  className="btn btn-outline-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Safety Data Sheet would be downloaded in a real application');
                  }}
                >
                  <i className="bi bi-file-earmark-pdf me-2"></i>
                  Download Safety Data Sheet (SDS)
                </a>
              </div>
            </div>
            
            {/* Reviews Tab */}
            <div className={`tab-pane fade ${activeTab === 'reviews' ? 'show active' : ''}`}>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="mb-0">Customer Reviews</h5>
                <button 
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => alert('In a real app, this would open a review form')}
                >
                  Write a Review
                </button>
              </div>
              
              <div className="card mb-3">
                <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <div>
                      <h6 className="mb-1">John D.</h6>
                      <div className="text-warning mb-2">
                        ★★★★★
                      </div>
                    </div>
                    <small className="text-muted">2 weeks ago</small>
                  </div>
                  <h6>Excellent Quality</h6>
                  <p className="mb-0">
                    Product arrived well-packaged and sealed. Very high purity as advertised. 
                    Will definitely purchase again.
                  </p>
                </div>
              </div>
              
              <div className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <div>
                      <h6 className="mb-1">Sarah T.</h6>
                      <div className="text-warning mb-2">
                        ★★★★<span className="text-muted">☆</span>
                      </div>
                    </div>
                    <small className="text-muted">1 month ago</small>
                  </div>
                  <h6>Good product, shipping could be faster</h6>
                  <p className="mb-0">
                    The product is exactly as described and works well for my needs. 
                    Only complaint is that shipping took longer than expected.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-5">
          <h2 className="mb-4">Related Products</h2>
          <div className="row g-4">
            {relatedProducts.map(relatedProduct => (
              <div key={relatedProduct.id} className="col-md-6 col-lg-3">
                <ProductCard product={relatedProduct} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails; 
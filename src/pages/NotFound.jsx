import { Link, useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();
  
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6 text-center">
          <div className="mb-4">
            <h1 className="display-1 text-primary fw-bold">404</h1>
            <h2 className="mb-4">Page Not Found</h2>
            <p className="lead mb-4">
              The page you're looking for doesn't exist or has been moved.
            </p>
          </div>
          
          <div className="mb-5">
            <img 
              src="https://cdn.pixabay.com/photo/2017/01/31/09/30/chemical-2023875_640.jpg" 
              alt="404 Illustration" 
              className="img-fluid rounded shadow-sm"
            />
          </div>
          
          <div className="d-flex justify-content-center gap-3 mb-4">
            <button 
              className="btn btn-outline-primary"
              onClick={() => navigate(-1)}
            >
              <i className="bi bi-arrow-left me-2"></i>
              Go Back
            </button>
            <Link to="/" className="btn btn-primary">
              <i className="bi bi-house me-2"></i>
              Back to Home
            </Link>
          </div>
          
          <p className="text-muted">
            Need help? <Link to="/contact">Contact our support team</Link>
          </p>
          
          <div className="mt-5">
            <h5>Popular Pages</h5>
            <div className="d-flex flex-wrap justify-content-center gap-2 mt-3">
              <Link to="/shop" className="btn btn-sm btn-outline-secondary">Shop</Link>
              <Link to="/shop?category=Acids" className="btn btn-sm btn-outline-secondary">Acids</Link>
              <Link to="/shop?category=Base+Chemicals" className="btn btn-sm btn-outline-secondary">Base Chemicals</Link>
              <Link to="/shop?category=Lab+Equipment" className="btn btn-sm btn-outline-secondary">Lab Equipment</Link>
              <Link to="/shop?category=Safety+Gear" className="btn btn-sm btn-outline-secondary">Safety Gear</Link>
              <Link to="/about" className="btn btn-sm btn-outline-secondary">About Us</Link>
              <Link to="/contact" className="btn btn-sm btn-outline-secondary">Contact</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound; 
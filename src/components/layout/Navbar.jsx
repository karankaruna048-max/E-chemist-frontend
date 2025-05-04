import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import CartModal from '../cart/CartModal';

const Navbar = () => {
  const { getItemsCount, toggleCart, isCartOpen } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top shadow-sm">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img src="/logo.png" alt="ChemShop Logo" height="40" className="me-2" />
            <span className="fw-bold text-primary">ChemShop</span>
          </Link>
          
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/shop">Shop</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
            </ul>

            <form className="d-flex mx-auto" onSubmit={handleSearch}>
              <div className="input-group">
                <input 
                  type="search" 
                  className="form-control" 
                  placeholder="Search products..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="btn btn-outline-primary" type="submit">
                  <i className="bi bi-search"></i>
                </button>
              </div>
            </form>

            <div className="d-flex align-items-center ms-lg-3 mt-3 mt-lg-0">
              <Link to="/login" className="btn btn-outline-secondary me-2">
                Login
              </Link>
              <button 
                className="btn btn-primary position-relative" 
                onClick={toggleCart}
              >
                <i className="bi bi-cart3"></i> Cart
                {getItemsCount() > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {getItemsCount()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {isCartOpen && <CartModal />}
    </>
  );
};

export default Navbar; 
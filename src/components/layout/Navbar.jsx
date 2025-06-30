import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import CartModal from '../cart/CartModal';
import { FaFlask, FaShoppingCart, FaSearch, FaUser, FaChevronDown } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { getItemsCount, toggleCart, isCartOpen } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  // Categories for dropdown
  const categories = [
    { name: 'Acids', path: '/shop?category=Acids' },
    { name: 'Base Chemicals', path: '/shop?category=Base+Chemicals' },
    { name: 'Solvents', path: '/shop?category=Solvents' },
    { name: 'Lab Equipment', path: '/shop?category=Lab+Equipment' },
    { name: 'Instruments', path: '/shop?category=Instruments' },
    { name: 'Safety Gear', path: '/shop?category=Safety+Gear' },
  ];

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  return (
    <>
      <div className="top-bar bg-dark text-white py-1">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex">
            <a href="tel:+1234567890" className="text-white me-3">
              <i className="bi bi-telephone me-1"></i> +1 (234) 567-890
            </a>
            <a href="mailto:info@chemshop.com" className="text-white">
              <i className="bi bi-envelope me-1"></i> info@chemshop.com
            </a>
          </div>
          <div>
            <a href="#" className="text-white me-3">Track Order</a>
            <a href="#" className="text-white">Help</a>
          </div>
        </div>
      </div>

      <nav className={`navbar navbar-expand-lg navbar-light sticky-top ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <FaFlask className="text-primary me-2" style={{ fontSize: '1.8rem' }} />
            <span className="fw-bold text-gradient">ChemShop</span>
          </Link>
          
          <button 
            className="navbar-toggler" 
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation"
          >
            <div className={`hamburger ${isMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>

          <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`} id="navbarContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" to="/">
                  <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    Home
                  </motion.span>
                </Link>
              </li>
              <li className="nav-item dropdown" onMouseEnter={() => setActiveDropdown('shop')} onMouseLeave={() => setActiveDropdown(null)}>
                <div className="nav-link dropdown-toggle" onClick={() => toggleDropdown('shop')}>
                  Shop <FaChevronDown className="ms-1" style={{ fontSize: '0.7rem' }} />
                </div>
                <AnimatePresence>
                  {activeDropdown === 'shop' && (
                    <motion.ul 
                      className="dropdown-menu show"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {categories.map((category, index) => (
                        <li key={index}>
                          <Link className="dropdown-item" to={category.path}>
                            {category.name}
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    About Us
                  </motion.span>
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">
                  <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    Contact
                  </motion.span>
                </Link>
              </li>
            </ul>

            <form className="d-flex mx-auto search-form" onSubmit={handleSearch}>
              <div className="input-group search-container">
                <input 
                  type="search" 
                  className="form-control search-input" 
                  placeholder="Search chemicals, equipment..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search products"
                />
                <button className="btn btn-primary search-button" type="submit" aria-label="Search">
                  <FaSearch />
                </button>
              </div>
            </form>

            <div className="d-flex align-items-center ms-lg-3 mt-3 mt-lg-0">
              <Link to="/login" className="btn btn-outline-primary me-2 d-flex align-items-center">
                <FaUser className="me-1" />
                <span className="d-none d-md-inline">Login</span>
              </Link>
              <motion.button 
                className="btn btn-primary position-relative cart-button" 
                onClick={toggleCart}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Shopping Cart"
              >
                <FaShoppingCart className="me-1" />
                <span className="d-none d-md-inline">Cart</span>
                {getItemsCount() > 0 && (
                  <motion.span 
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    key={getItemsCount()}
                  >
                    {getItemsCount()}
                  </motion.span>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </nav>
      
      {isCartOpen && <CartModal />}
    </>
  );
};

export default Navbar; 
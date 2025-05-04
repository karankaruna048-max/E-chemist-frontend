import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/products/ProductCard';

// Mock data for demo purposes
const mockProducts = [
  {
    id: 1,
    name: 'Sodium Hydroxide',
    description: 'High purity sodium hydroxide (NaOH) pellets, 99% pure. Used in soap making, cleaning agents, and pH adjustment.',
    price: 24.99,
    originalPrice: 29.99,
    discount: 17,
    category: 'Base Chemicals',
    brand: 'ChemPure',
    image: 'https://i.ibb.co/jTQfBvS/sodium-hydroxide.jpg',
    inStock: true,
    hazardLevel: 'high'
  },
  {
    id: 2,
    name: 'Laboratory Glassware Set',
    description: 'Complete set of borosilicate glass beakers, flasks, and cylinders for precision laboratory work.',
    price: 89.99,
    originalPrice: 89.99,
    discount: 0,
    category: 'Lab Equipment',
    brand: 'LabMaster',
    image: 'https://i.ibb.co/6NhjgY8/lab-glassware.jpg',
    inStock: true,
    hazardLevel: 'low'
  },
  {
    id: 3,
    name: 'Hydrochloric Acid',
    description: 'Reagent grade HCl solution (37%). For industrial cleaning, pH adjustment, and laboratory applications.',
    price: 32.50,
    originalPrice: 39.99,
    discount: 19,
    category: 'Acids',
    brand: 'ChemPure',
    image: 'https://i.ibb.co/G2wKRvJ/hydrochloric-acid.jpg',
    inStock: true,
    hazardLevel: 'high'
  },
  {
    id: 4,
    name: 'Digital pH Meter',
    description: 'Professional grade digital pH meter with automatic calibration. Range: 0-14 pH with ±0.01 accuracy.',
    price: 119.99,
    originalPrice: 119.99,
    discount: 0,
    category: 'Instruments',
    brand: 'LabTech',
    image: 'https://i.ibb.co/7jWqXYS/ph-meter.jpg',
    inStock: true,
    hazardLevel: 'low'
  },
  {
    id: 5,
    name: 'Safety Goggles',
    description: 'Chemical splash resistant safety goggles with anti-fog coating. Provides full eye protection in laboratory environments.',
    price: 18.99,
    originalPrice: 24.99,
    discount: 24,
    category: 'Safety Gear',
    brand: 'SafetyFirst',
    image: 'https://i.ibb.co/qFSZP3b/safety-goggles.jpg',
    inStock: true,
    hazardLevel: 'low'
  },
  {
    id: 6,
    name: 'Methanol',
    description: 'HPLC grade methanol (CH₃OH), 99.9% pure. For chromatography, cleaning, and solvent applications.',
    price: 42.99,
    originalPrice: 42.99,
    discount: 0,
    category: 'Solvents',
    brand: 'ChemPure',
    image: 'https://i.ibb.co/gRdvNLH/methanol.jpg',
    inStock: false,
    hazardLevel: 'medium'
  },
  {
    id: 7,
    name: 'Laboratory Coat',
    description: 'Chemical resistant lab coat made from 100% cotton with snap buttons and knitted cuffs.',
    price: 34.99,
    originalPrice: 39.99,
    discount: 13,
    category: 'Safety Gear',
    brand: 'SafetyFirst',
    image: 'https://i.ibb.co/FWxDTBq/lab-coat.jpg',
    inStock: true,
    hazardLevel: 'low'
  },
  {
    id: 8,
    name: 'Sulfuric Acid',
    description: 'ACS grade sulfuric acid (H₂SO₄), 95-98% concentration. For battery applications and laboratory use.',
    price: 36.50,
    originalPrice: 36.50,
    discount: 0,
    category: 'Acids',
    brand: 'ChemPure',
    image: 'https://i.ibb.co/SmPb2BQ/sulfuric-acid.jpg',
    inStock: true,
    hazardLevel: 'high'
  }
];

const categories = [
  'All Categories', 'Acids', 'Base Chemicals', 'Solvents', 
  'Lab Equipment', 'Instruments', 'Safety Gear'
];

const brands = ['All Brands', 'ChemPure', 'LabMaster', 'LabTech', 'SafetyFirst'];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  // Initialize filters from URL parameters
  useEffect(() => {
    const category = searchParams.get('category') || 'All Categories';
    const brand = searchParams.get('brand') || 'All Brands';
    const search = searchParams.get('search') || '';
    const sort = searchParams.get('sort') || 'featured';
    const page = parseInt(searchParams.get('page') || '1');
    
    setSelectedCategory(category);
    setSelectedBrand(brand);
    setSearchTerm(search);
    setSortBy(sort);
    setCurrentPage(page);
  }, [searchParams]);

  // Fetch products (mocked)
  useEffect(() => {
    const fetchProducts = () => {
      setLoading(true);
      // Simulate API call
      setTimeout(() => {
        setProducts(mockProducts);
        setLoading(false);
      }, 800);
    };

    fetchProducts();
  }, []);

  // Apply filters and sorting
  useEffect(() => {
    if (products.length === 0) return;

    let filtered = [...products];

    // Category filter
    if (selectedCategory !== 'All Categories') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Brand filter
    if (selectedBrand !== 'All Brands') {
      filtered = filtered.filter(product => product.brand === selectedBrand);
    }

    // Price range filter
    filtered = filtered.filter(
      product => product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        product => 
          product.name.toLowerCase().includes(term) || 
          product.description.toLowerCase().includes(term) ||
          product.category.toLowerCase().includes(term)
      );
    }

    // Sorting
    switch (sortBy) {
      case 'price-low-high':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name-a-z':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-z-a':
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'discount':
        filtered.sort((a, b) => b.discount - a.discount);
        break;
      default: // 'featured' or any other value
        // Do nothing, keep original order
        break;
    }

    setFilteredProducts(filtered);
  }, [products, selectedCategory, selectedBrand, priceRange, searchTerm, sortBy]);

  // Update URL with filter parameters
  const updateFilters = (filters) => {
    // Create new search params object
    const newParams = {};
    
    // Only add parameters that are not default values
    if (filters.category && filters.category !== 'All Categories') {
      newParams.category = filters.category;
    }
    
    if (filters.brand && filters.brand !== 'All Brands') {
      newParams.brand = filters.brand;
    }
    
    if (filters.sort && filters.sort !== 'featured') {
      newParams.sort = filters.sort;
    }
    
    if (filters.search) {
      newParams.search = filters.search;
    }
    
    if (filters.page && filters.page !== 1) {
      newParams.page = filters.page;
    }
    
    // Update the URL
    setSearchParams(newParams);
  };

  // Handle filter changes
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    updateFilters({ 
      category, 
      brand: selectedBrand, 
      sort: sortBy, 
      search: searchTerm, 
      page: 1 
    });
  };

  const handleBrandChange = (brand) => {
    setSelectedBrand(brand);
    setCurrentPage(1);
    updateFilters({ 
      category: selectedCategory, 
      brand, 
      sort: sortBy, 
      search: searchTerm, 
      page: 1 
    });
  };

  const handlePriceChange = (range) => {
    setPriceRange(range);
    setCurrentPage(1);
    // Price range is not included in URL for simplicity
  };

  const handleSortChange = (e) => {
    const sort = e.target.value;
    setSortBy(sort);
    updateFilters({ 
      category: selectedCategory, 
      brand: selectedBrand, 
      sort, 
      search: searchTerm, 
      page: currentPage 
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateFilters({ 
      category: selectedCategory, 
      brand: selectedBrand, 
      sort: sortBy, 
      search: searchTerm, 
      page: 1 
    });
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    updateFilters({ 
      category: selectedCategory, 
      brand: selectedBrand, 
      sort: sortBy, 
      search: searchTerm, 
      page 
    });
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Pagination calculations
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <div className="container py-5">
      <h1 className="mb-4">Shop Chemical Products</h1>
      
      {/* Search bar for mobile */}
      <div className="d-md-none mb-4">
        <form onSubmit={handleSearch}>
          <div className="input-group">
            <input 
              type="search" 
              className="form-control" 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn btn-primary" type="submit">
              <i className="bi bi-search"></i>
            </button>
          </div>
        </form>
      </div>

      <div className="row">
        {/* Filters sidebar */}
        <div className="col-md-3 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Filters</h5>
              
              {/* Category filter */}
              <div className="mb-4">
                <h6>Categories</h6>
                <div className="list-group list-group-flush">
                  {categories.map(category => (
                    <button
                      key={category}
                      className={`list-group-item list-group-item-action ${
                        selectedCategory === category ? 'active' : ''
                      }`}
                      onClick={() => handleCategoryChange(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Brand filter */}
              <div className="mb-4">
                <h6>Brands</h6>
                <div className="list-group list-group-flush">
                  {brands.map(brand => (
                    <button
                      key={brand}
                      className={`list-group-item list-group-item-action ${
                        selectedBrand === brand ? 'active' : ''
                      }`}
                      onClick={() => handleBrandChange(brand)}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Price range filter */}
              <div className="mb-4">
                <h6>Price Range</h6>
                <div className="px-2">
                  <div className="d-flex justify-content-between mb-2">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                  <input
                    type="range"
                    className="form-range"
                    min="0"
                    max="200"
                    step="10"
                    value={priceRange[1]}
                    onChange={(e) => handlePriceChange([priceRange[0], parseInt(e.target.value)])}
                  />
                </div>
              </div>
              
              {/* Desktop search */}
              <div className="d-none d-md-block">
                <h6>Search</h6>
                <form onSubmit={handleSearch}>
                  <div className="input-group mb-3">
                    <input 
                      type="search" 
                      className="form-control" 
                      placeholder="Search..." 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button className="btn btn-primary" type="submit">
                      <i className="bi bi-search"></i>
                    </button>
                  </div>
                </form>
              </div>
              
              {/* Reset filters button */}
              <button
                className="btn btn-outline-secondary w-100 mt-2"
                onClick={() => {
                  setSelectedCategory('All Categories');
                  setSelectedBrand('All Brands');
                  setPriceRange([0, 200]);
                  setSearchTerm('');
                  setSortBy('featured');
                  setCurrentPage(1);
                  setSearchParams({});
                }}
              >
                Reset Filters
              </button>
            </div>
          </div>
        </div>
        
        {/* Product grid */}
        <div className="col-md-9">
          {/* Sort and result count */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <span className="text-muted">
                Showing {filteredProducts.length} products
              </span>
            </div>
            <div className="d-flex align-items-center">
              <label htmlFor="sort" className="me-2">Sort by:</label>
              <select
                id="sort"
                className="form-select"
                value={sortBy}
                onChange={handleSortChange}
              >
                <option value="featured">Featured</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="name-a-z">Name: A to Z</option>
                <option value="name-z-a">Name: Z to A</option>
                <option value="discount">Discount</option>
              </select>
            </div>
          </div>
          
          {/* Loading state */}
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3">Loading products...</p>
            </div>
          ) : (
            <>
              {/* No results message */}
              {filteredProducts.length === 0 ? (
                <div className="alert alert-info">
                  <i className="bi bi-exclamation-circle me-2"></i>
                  No products match your search criteria. Try adjusting your filters.
                </div>
              ) : (
                <div className="row g-4">
                  {/* Product cards */}
                  {currentProducts.map(product => (
                    <div key={product.id} className="col-sm-6 col-lg-4">
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              )}
              
              {/* Pagination */}
              {filteredProducts.length > productsPerPage && (
                <nav className="mt-5">
                  <ul className="pagination justify-content-center">
                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        Previous
                      </button>
                    </li>
                    
                    {[...Array(totalPages).keys()].map(number => (
                      <li
                        key={number + 1}
                        className={`page-item ${currentPage === number + 1 ? 'active' : ''}`}
                      >
                        <button
                          className="page-link"
                          onClick={() => handlePageChange(number + 1)}
                        >
                          {number + 1}
                        </button>
                      </li>
                    ))}
                    
                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </nav>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop; 
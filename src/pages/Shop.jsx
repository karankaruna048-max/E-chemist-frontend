import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts ,getBrands,getCategories } from '../services/apiService';
import ProductCard from '../components/products/ProductCard';
import { get } from '../services/api/method';


const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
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
  useEffect( () => {
    // alert('Fetching products...');
    // const newproduct = await getProducts(searchParams);
    // alert(JSON.stringify(newproduct));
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
    fetchCategories();
    fetchBrands();
    fetchProducts();
  }, []);

  const fetchBrands = async () => {
    setLoading(true);
    const brands = await getBrands();
    setBrands(brands);
    setLoading(false);
  };

  const fetchCategories = async () => {
    setLoading(true);
    const categories = await getCategories();
    setCategories(categories);
    setLoading(false);
  };

    const fetchProducts = async () => {
      setLoading(true);
      const products = await getProducts();
      setProducts(products);
      setLoading(false);
    };

  // Apply filters and sorting
  useEffect(() => {

let queryParams = new URLSearchParams();

if (selectedCategory && selectedCategory !== 'All Categories') {
  queryParams.set('category', selectedCategory);
}
if (selectedBrand && selectedBrand !== 'All Brands') {
  queryParams.set('brand', selectedBrand);
}
if (searchTerm) {
  queryParams.set('search', searchTerm);
}

if (sortBy && sortBy !== 'featured') {
  queryParams.set('sortBy', sortBy);
}
if(sortBy == 'featured') {
  queryParams.set('featured', true);
}

// Convert URLSearchParams to a plain object
const paramsObject = {};
for (const [key, value] of queryParams.entries()) {
  paramsObject[key] = value;
}

// Fetch products with the current filters
const fetchFilteredProducts = async () => {
  setLoading(true);
  try {
    const filteredProducts = await getProducts(paramsObject);
    setFilteredProducts(filteredProducts);
  } catch (error) {
    console.error('Error fetching filtered products:', error);
  } finally {
    setLoading(false);
  }
};

// Call the function to fetch filtered products
if (Object.keys(paramsObject).length > 0) {
  fetchFilteredProducts();
}

if (products.length === 0) return;


let filtered = [...products];

// Filter by category
// if (selectedCategory && selectedCategory !== 'All Categories') {
//   filtered = filtered.filter(product => product.category === selectedCategory);
// }

// Filter by brand
// if (selectedBrand && selectedBrand !== 'All Brands') {
//   filtered = filtered.filter(product => product.brand === selectedBrand);
// }

// Filter by price
// filtered = filtered.filter(
//   product => product.price >= priceRange[0] && product.price <= priceRange[1]
// );

// Filter by search term
// if (searchTerm) {
//   const term = searchTerm.toLowerCase();
//   filtered = filtered.filter(
//     product =>
//       product.name.toLowerCase().includes(term) ||
//       product.description.toLowerCase().includes(term) ||
//       product.category.toLowerCase().includes(term)
//   );
// }


    // Sorting
    // switch (sortBy) {
    //   case 'low-high':
    //     filtered.sort((a, b) => a.price - b.price);
    //     break;
    //   case 'high-low':
    //     filtered.sort((a, b) => b.price - a.price);
    //     break;
    //   case 'ASC':
    //     filtered.sort((a, b) => a.name.localeCompare(b.name));
    //     break;
    //   case 'DESC':
    //     filtered.sort((a, b) => b.name.localeCompare(a.name));
    //     break;
    //   case 'discount':
    //     filtered.sort((a, b) => b.discount - a.discount);
    //     break;
    //   default: // 'featured' or any other value
    //     // Do nothing, keep original order
    //     break;
    // }
    setFilteredProducts(filtered);
  }, [products, selectedCategory, selectedBrand, priceRange, searchTerm, sortBy]);

  // Update URL with filter parameters
  const updateFilters = (filters) => {
    alert('Updating filters with: ' + JSON.stringify(filters));
    // Create new search params object
    const newParams = {};
    
    // Only add parameters that are not default values
    if (filters.category && filters.category !== 'All Categories') {
      newParams.category = filters.category;
    }
    
    if (filters.brand && filters.brand !== 'All Brands') {
      newParams.brand = filters.brand;
    }
    
    if (filters.sort ) {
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
    alert(`Price range changed to: ${range}`);
    setPriceRange(range);
    alert(`Price range updated: ${currentPage}`);
    setCurrentPage(1);
    alert(`Updating filters with price range: ${currentPage}`);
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
                  <button
                    key="all-categories"
                    className={`list-group-item list-group-item-action ${selectedCategory === 'All Categories' ? 'active' : ''}`}
                    onClick={() => handleCategoryChange('All Categories')}
                  >
                    All Categories
                  </button>
                  {categories.map(category => (
                    <button
                      key={category.slug || category.id || category.name}
                      className={`list-group-item list-group-item-action ${selectedCategory === category.slug ? 'active' : ''}`}
                      onClick={() => handleCategoryChange(category.slug)}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Brand filter */}
              <div className="mb-4">
                <h6>Brands</h6>
                <div className="list-group list-group-flush">
                  <button
                    key="all-brands"
                    className={`list-group-item list-group-item-action ${selectedBrand === 'All Brands' ? 'active' : ''}`}
                    onClick={() => handleBrandChange('All Brands')}
                  >
                    All Brands
                  </button>
                  {brands.map(brand => (
                    <button
                      key={brand.slug || brand.id || brand.name}
                      className={`list-group-item list-group-item-action ${selectedBrand === brand.slug ? 'active' : ''}`}
                      onClick={() => handleBrandChange(brand.slug)}
                    >
                      {brand.name}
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
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
                <option value="ASC">Name: A to Z</option>
                <option value="DESC">Name: Z to A</option>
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
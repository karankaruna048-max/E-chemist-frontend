import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/products/ProductCard';
import { getProducts  ,getCategories } from '../services/apiService';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getapiCategories();
    fetchProducts();
  }, []);

    const getapiCategories = async () => {
    try {
      setLoading(true);
      const categories = await getCategories();
      console.log(JSON.stringify(categories));
      setCategories(categories);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const products = await getProducts({ featured: true });
      console.log(JSON.stringify(products));
      setProducts(products);
      setLoading(false);
      setFeaturedProducts(products);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-primary text-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">Quality Chemicals for Your Research & Industry</h1>
              <p className="fs-5 mb-4">
                Discover our comprehensive range of laboratory chemicals, equipment, and safety gear for all your scientific and industrial needs.
              </p>
              <div className="d-flex gap-3">
                <Link to="/shop" className="btn btn-light btn-lg">
                  Shop Now
                </Link>
                <Link to="/about" className="btn btn-outline-light btn-lg">
                  Learn More
                </Link>
              </div>
            </div>
            <div className="col-lg-6 d-none d-lg-block">
              <img 
                src="https://www.nationallaboratorysales.com/wp-content/uploads/2023/04/Chemical-Shelf.png" 
                alt="Laboratory Equipment" 
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Shop by Category</h2>
          <div className="row g-4">
            {categories.map(category => (
              <div key={category.id} className="col-md-6 col-lg-3">
                <Link to={`/shop?category=${category.slug}`} className="text-decoration-none">
                  <div className="card h-100 shadow-sm border-0 hover-scale">
                    <img 
                      src={category.image}
                      className="card-img-top" 
                      alt={category.name} 
                      style={{ height: '180px', objectFit: 'cover' }}
                    />
                    <div className="card-body text-center">
                      <div className="d-inline-block bg-primary text-white rounded-circle p-3 mb-3">
                        <i className={`bi bi-${category.icon} fs-4`}></i>
                      </div>
                      <h4 className="card-title">{category.name}</h4>
                      <p className="card-text text-muted">{category.description}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Featured Products</h2>
            <Link to="/shop" className="btn btn-outline-primary">
              View All Products
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3">Loading products...</p>
            </div>
          ) : (
            <div className="row g-4">
              {featuredProducts.map(product => (
                <div key={product.id} className="col-md-6 col-lg-3">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Special Category Banner */}
{categories?.some(category => category.spl_category === true) && (() => {
  const specialCategory = categories.find(cat => cat.spl_category === true);

  return (
    <section className="py-5 bg-warning">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h2 className="fw-bold">{specialCategory?.notes || 'Safety First'}</h2>
            <p className="fs-5">
              {specialCategory?.description || 'Here our products are designed to ensure your satisfactions and safety while handling chemicals.'}
            </p>
            <Link to={`/shop?category=${encodeURIComponent(specialCategory?.slug || 'Safety Gear')}`} className="btn btn-dark">
              Shop {specialCategory?.name || 'Safety Equipment'}
            </Link>
          </div>
          <div className="col-lg-6">
            <img 
              src={specialCategory?.image}
              alt={specialCategory?.name || "Safety Equipment"} 
              className="img-fluid rounded shadow"
            />
          </div>
        </div>
      </div>
    </section>
  );
})()}

      {/* Newsletter & Testimonials */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                  <h3>Stay Updated</h3>
                  <p>Subscribe to our newsletter for product updates, special offers, and safety tips</p>
                  <form className="mt-3">
                    <div className="input-group">
                      <input 
                        type="email" 
                        className="form-control" 
                        placeholder="Your email address"
                        aria-label="Your email address" 
                      />
                      <button className="btn btn-primary" type="submit">Subscribe</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <h3>What Our Customers Say</h3>
                  <div className="d-flex flex-column h-100 justify-content-center">
                    <blockquote className="blockquote mb-0">
                      <p>"ChemShop has been our go-to supplier for laboratory chemicals for over 3 years. Their quality and service are unmatched in the industry."</p>
                      <footer className="blockquote-footer mt-2">
                        Dr. Sarah Johnson, <cite>Research Scientist at BioTech Labs</cite>
                      </footer>
                    </blockquote>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 
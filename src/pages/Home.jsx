import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/products/ProductCard';
import { getProducts as fetchapiProducts } from '../services/apiService';

// Mock data for demo purposes
const mockFeaturedProducts = [
  {
    id: 1,
    name: 'Sodium Hydroxide',
    description: 'High purity sodium hydroxide (NaOH) pellets, 99% pure. Used in soap making, cleaning agents, and pH adjustment.',
    price: 24.99,
    originalPrice: 29.99,
    discount: 17,
    category: 'Base Chemicals',
    image: 'https://images.fineartamerica.com/images-medium-large/2-sodium-hydroxide-andrew-lambert-photography.jpg',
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
    image: 'https://cdnb.artstation.com/p/marketplace/presentation_assets/000/712/265/large/file.jpg?1612610535',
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
    image: 'https://www.carolina.com/images/product/large/867790.jpg',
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
    image: 'https://5.imimg.com/data5/UH/MR/JJ/SELLER-9058444/digital-ph-meter.jpg',
    inStock: true,
    hazardLevel: 'low'
  }
];

const categories = [
  {
    id: 1,
    name: 'Acids & Bases',
    description: 'Foundation chemicals for laboratories and industries',
    icon: 'flask',
    image: 'https://media.geeksforgeeks.org/wp-content/uploads/20230129114326/Acids-Bases-and-Salts-(1)-768.png',
  },
  {
    id: 2,
    name: 'Lab Equipment',
    description: 'Precision tools for scientific research',
    icon: 'tools',
    image: 'https://urduesl.com/wp-content/uploads/2023/08/common-laboratory-equipment.webp',
  },
  {
    id: 3,
    name: 'Safety Gear',
    description: 'Protection for handling hazardous materials',
    icon: 'shield',
    image: 'https://cdn.safetyskills.com/wp-content/uploads/2018/04/14083512/AdobeStock_59227359.jpeg',
  },
  {
    id: 4,
    name: 'Solvents',
    description: 'Pure solvents for various applications',
    icon: 'droplet',
    image: 'https://extractiongradesolvents.com/wp-content/uploads/2022/01/organic-solvents-what-are-they.png',
  }
];

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts1();
    // In a real app, this would be an API call
    const fetchProducts = () => {
      setLoading(true);
     
        setFeaturedProducts(mockFeaturedProducts);
        setLoading(false);
    };

    fetchProducts();
  }, []);

  const fetchProducts1 = async () => {
    try {
      setLoading(true);
      const products = await fetchapiProducts();
      console.log(JSON.stringify(products));
      setProducts(products);
      setLoading(false);
      const featuredProducts = products.filter((product) => product.featured_product);
      setFeaturedProducts(featuredProducts);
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
                <Link to={`/shop?category=${category.name}`} className="text-decoration-none">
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

      {/* Safety Banner */}
      <section className="py-5 bg-warning">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h2 className="fw-bold">Safety First</h2>
              <p className="fs-5">
                At ChemShop, we prioritize your safety. All our products come with detailed 
                safety data sheets and handling instructions. We also offer a wide range of 
                safety equipment to ensure your workplace remains hazard-free.
              </p>
              <Link to="/shop?category=Safety+Gear" className="btn btn-dark">
                Shop Safety Equipment
              </Link>
            </div>
            <div className="col-lg-6">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/2/2e/Lab_safety_glasses_and_gloves.jpg" 
                alt="Safety Equipment" 
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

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
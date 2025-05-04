import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="container py-5">
      <div className="row mb-5">
        <div className="col-lg-8 mx-auto text-center">
          <h1 className="display-4 mb-4">About ChemShop</h1>
          <p className="lead mb-4">
            Your trusted source for high-quality chemicals and laboratory supplies since 1985.
          </p>
          <hr className="my-5" />
        </div>
      </div>

      {/* Company Overview */}
      <div className="row align-items-center mb-5">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h2>Our Story</h2>
          <p>
            Founded in 1985 by Dr. Thomas Williams, ChemShop began as a small supplier of specialty chemicals for research laboratories in the Chicago area. With an unwavering commitment to quality and safety, the company quickly gained a reputation for excellence among academic and industrial researchers.
          </p>
          <p>
            Over the past 40 years, we've expanded our operations to serve customers nationwide, offering a comprehensive range of chemicals, laboratory equipment, and safety gear. Today, ChemShop is recognized as a leading provider in the industry, trusted by universities, pharmaceutical companies, and manufacturing facilities across the country.
          </p>
          <p>
            Despite our growth, we remain committed to the core values that defined us from the beginning: product quality, safety, customer service, and environmental responsibility.
          </p>
        </div>
        <div className="col-lg-6">
          <img 
            src="https://cdn.pixabay.com/photo/2017/01/31/09/30/chemical-2023875_640.jpg" 
            alt="ChemShop Laboratory" 
            className="img-fluid rounded shadow-sm"
          />
        </div>
      </div>

      {/* Mission & Values */}
      <div className="row mb-5">
        <div className="col-12">
          <div className="card bg-light border-0">
            <div className="card-body p-5">
              <div className="row">
                <div className="col-lg-4 mb-4 mb-lg-0">
                  <h3 className="mb-4">Our Mission</h3>
                  <p className="mb-0">
                    To provide high-quality chemical products and laboratory supplies with an unwavering commitment to safety, service, and environmental responsibility, empowering our customers to advance scientific discovery and industrial progress.
                  </p>
                </div>
                <div className="col-lg-8">
                  <h3 className="mb-4">Our Values</h3>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <div className="d-flex">
                        <div className="flex-shrink-0">
                          <div className="bg-primary rounded-circle p-3 text-white">
                            <i className="bi bi-shield-check fs-4"></i>
                          </div>
                        </div>
                        <div className="flex-grow-1 ms-3">
                          <h5>Safety First</h5>
                          <p className="mb-0">We prioritize the safety of our customers, employees, and the environment in everything we do.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="d-flex">
                        <div className="flex-shrink-0">
                          <div className="bg-primary rounded-circle p-3 text-white">
                            <i className="bi bi-award fs-4"></i>
                          </div>
                        </div>
                        <div className="flex-grow-1 ms-3">
                          <h5>Quality Assurance</h5>
                          <p className="mb-0">We maintain rigorous quality control standards to ensure product purity and reliability.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="d-flex">
                        <div className="flex-shrink-0">
                          <div className="bg-primary rounded-circle p-3 text-white">
                            <i className="bi bi-headset fs-4"></i>
                          </div>
                        </div>
                        <div className="flex-grow-1 ms-3">
                          <h5>Customer Service</h5>
                          <p className="mb-0">We are dedicated to providing exceptional service and technical support to our customers.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="d-flex">
                        <div className="flex-shrink-0">
                          <div className="bg-primary rounded-circle p-3 text-white">
                            <i className="bi bi-tree fs-4"></i>
                          </div>
                        </div>
                        <div className="flex-grow-1 ms-3">
                          <h5>Environmental Responsibility</h5>
                          <p className="mb-0">We strive to minimize our environmental impact and promote sustainable practices.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="row mb-5">
        <div className="col-12 text-center mb-4">
          <h2>Our Certifications</h2>
          <p className="lead">
            We adhere to the highest industry standards and quality control measures
          </p>
        </div>
        
        <div className="col-md-4 mb-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body text-center">
              <div className="display-1 text-primary mb-3">
                <i className="bi bi-patch-check"></i>
              </div>
              <h4>ISO 9001:2015</h4>
              <p className="text-muted">
                Quality Management System certification ensuring consistent delivery of products that meet customer and regulatory requirements.
              </p>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body text-center">
              <div className="display-1 text-primary mb-3">
                <i className="bi bi-shield-check"></i>
              </div>
              <h4>ISO 14001:2015</h4>
              <p className="text-muted">
                Environmental Management System certification demonstrating our commitment to minimizing environmental impact.
              </p>
            </div>
          </div>
        </div>
        
        <div className="col-md-4 mb-4">
          <div className="card h-100 border-0 shadow-sm">
            <div className="card-body text-center">
              <div className="display-1 text-primary mb-3">
                <i className="bi bi-award"></i>
              </div>
              <h4>OSHA VPP Star</h4>
              <p className="text-muted">
                Recognition from the Occupational Safety and Health Administration for exemplary workplace safety and health programs.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="row mb-5">
        <div className="col-12 text-center mb-4">
          <h2>Our Leadership Team</h2>
          <p className="lead">
            Meet the experts behind ChemShop's excellence
          </p>
        </div>
        
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card border-0 shadow-sm">
            <img 
              src="https://cdn.pixabay.com/photo/2017/01/31/09/30/chemical-2023875_640.jpg" 
              className="card-img-top" 
              alt="CEO"
            />
            <div className="card-body text-center">
              <h5 className="card-title mb-1">Dr. Robert Williams</h5>
              <p className="text-muted small mb-2">Chief Executive Officer</p>
              <p className="card-text small">
                Ph.D. in Chemical Engineering with over 25 years of experience in the chemical industry.
              </p>
            </div>
          </div>
        </div>
        
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card border-0 shadow-sm">
            <img 
              src="https://cdn.pixabay.com/photo/2017/01/31/09/30/chemical-2023875_640.jpg" 
              className="card-img-top" 
              alt="CSO"
            />
            <div className="card-body text-center">
              <h5 className="card-title mb-1">Dr. Sarah Chen</h5>
              <p className="text-muted small mb-2">Chief Scientific Officer</p>
              <p className="card-text small">
                Ph.D. in Chemistry with expertise in analytical chemistry and quality control procedures.
              </p>
            </div>
          </div>
        </div>
        
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card border-0 shadow-sm">
            <img 
              src="https://cdn.pixabay.com/photo/2017/01/31/09/30/chemical-2023875_640.jpg" 
              className="card-img-top" 
              alt="COO"
            />
            <div className="card-body text-center">
              <h5 className="card-title mb-1">Michael Johnson</h5>
              <p className="text-muted small mb-2">Chief Operations Officer</p>
              <p className="card-text small">
                MBA with extensive experience in supply chain management and operational excellence.
              </p>
            </div>
          </div>
        </div>
        
        <div className="col-lg-3 col-md-6 mb-4">
          <div className="card border-0 shadow-sm">
            <img 
              src="https://cdn.pixabay.com/photo/2017/01/31/09/30/chemical-2023875_640.jpg" 
              className="card-img-top" 
              alt="Safety Officer"
            />
            <div className="card-body text-center">
              <h5 className="card-title mb-1">Dr. James Rodriguez</h5>
              <p className="text-muted small mb-2">Chief Safety Officer</p>
              <p className="card-text small">
                Ph.D. in Environmental Health with expertise in chemical safety regulations and protocols.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="row">
        <div className="col-12">
          <div className="card bg-primary text-white border-0">
            <div className="card-body p-5 text-center">
              <h2 className="mb-3">Ready to Get Started?</h2>
              <p className="lead mb-4">
                Experience the ChemShop difference with our high-quality products and exceptional customer service.
              </p>
              <Link to="/shop" className="btn btn-light btn-lg me-2">
                Shop Now
              </Link>
              <Link to="/contact" className="btn btn-outline-light btn-lg">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About; 
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // In a real app, you would send the form data to your backend
      console.log('Form submitted:', formData);
      
      setLoading(false);
      setFormSubmitted(true);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 1000);
  };
  
  return (
    <div className="container py-5">
      <div className="row mb-5">
        <div className="col-lg-8 mx-auto text-center">
          <h1 className="display-4 mb-4">Contact Us</h1>
          <p className="lead">
            Have questions about our products or services? Our team is here to help.
          </p>
          <hr className="my-5" />
        </div>
      </div>
      
      <div className="row">
        {/* Contact Information */}
        <div className="col-lg-4 mb-5 mb-lg-0">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h3 className="card-title mb-4">Get In Touch</h3>
              
              <div className="d-flex mb-4">
                <div className="flex-shrink-0">
                  <div className="bg-primary rounded-circle p-3 text-white">
                    <i className="bi bi-geo-alt fs-4"></i>
                  </div>
                </div>
                <div className="flex-grow-1 ms-3">
                  <h5>Our Location</h5>
                  <p className="mb-0">
                    123 Chemical Avenue<br />
                    Chicago, IL 60601<br />
                    United States
                  </p>
                </div>
              </div>
              
              <div className="d-flex mb-4">
                <div className="flex-shrink-0">
                  <div className="bg-primary rounded-circle p-3 text-white">
                    <i className="bi bi-telephone fs-4"></i>
                  </div>
                </div>
                <div className="flex-grow-1 ms-3">
                  <h5>Phone Number</h5>
                  <p className="mb-0">
                    Main: (123) 456-7890<br />
                    Toll-free: 1-800-CHEMSHOP<br />
                    Fax: (123) 456-7891
                  </p>
                </div>
              </div>
              
              <div className="d-flex mb-4">
                <div className="flex-shrink-0">
                  <div className="bg-primary rounded-circle p-3 text-white">
                    <i className="bi bi-envelope fs-4"></i>
                  </div>
                </div>
                <div className="flex-grow-1 ms-3">
                  <h5>Email Address</h5>
                  <p className="mb-0">
                    General Inquiries: info@chemshop.com<br />
                    Customer Support: support@chemshop.com<br />
                    Sales: sales@chemshop.com
                  </p>
                </div>
              </div>
              
              <div className="d-flex mb-4">
                <div className="flex-shrink-0">
                  <div className="bg-primary rounded-circle p-3 text-white">
                    <i className="bi bi-clock fs-4"></i>
                  </div>
                </div>
                <div className="flex-grow-1 ms-3">
                  <h5>Business Hours</h5>
                  <p className="mb-0">
                    Monday - Friday: 8:00 AM - 6:00 PM<br />
                    Saturday: 9:00 AM - 1:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
              
              <h5 className="mt-5 mb-3">Connect With Us</h5>
              <div className="d-flex gap-3">
                <a href="#" className="btn btn-outline-primary rounded-circle">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="#" className="btn btn-outline-primary rounded-circle">
                  <i className="bi bi-twitter"></i>
                </a>
                <a href="#" className="btn btn-outline-primary rounded-circle">
                  <i className="bi bi-linkedin"></i>
                </a>
                <a href="#" className="btn btn-outline-primary rounded-circle">
                  <i className="bi bi-instagram"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Contact Form */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-lg-5">
              <h3 className="card-title mb-4">Send Us a Message</h3>
              
              {formSubmitted ? (
                <div className="alert alert-success">
                  <h4><i className="bi bi-check-circle me-2"></i>Thank You!</h4>
                  <p className="mb-0">
                    Your message has been received. We'll get back to you as soon as possible.
                  </p>
                </div>
              ) : formError ? (
                <div className="alert alert-danger">
                  <h4><i className="bi bi-exclamation-circle me-2"></i>Oops!</h4>
                  <p className="mb-0">
                    Something went wrong. Please try again or contact us directly at support@chemshop.com.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="name" className="form-label">Your Name*</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="name" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    
                    <div className="col-md-6">
                      <label htmlFor="email" className="form-label">Email Address*</label>
                      <input 
                        type="email" 
                        className="form-control" 
                        id="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    
                    <div className="col-md-6">
                      <label htmlFor="phone" className="form-label">Phone Number</label>
                      <input 
                        type="tel" 
                        className="form-control" 
                        id="phone" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                    
                    <div className="col-md-6">
                      <label htmlFor="subject" className="form-label">Subject*</label>
                      <select 
                        className="form-select" 
                        id="subject" 
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select a subject</option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Product Question">Product Question</option>
                        <option value="Technical Support">Technical Support</option>
                        <option value="Order Status">Order Status</option>
                        <option value="Shipping Question">Shipping Question</option>
                        <option value="Return Request">Return Request</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    
                    <div className="col-12">
                      <label htmlFor="message" className="form-label">Message*</label>
                      <textarea 
                        className="form-control" 
                        id="message" 
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>
                    
                    <div className="col-12">
                      <div className="form-check">
                        <input 
                          className="form-check-input" 
                          type="checkbox" 
                          id="privacyPolicy"
                          required
                        />
                        <label className="form-check-label" htmlFor="privacyPolicy">
                          I agree to the <a href="#">Privacy Policy</a> and consent to ChemShop processing my data.
                        </label>
                      </div>
                    </div>
                    
                    <div className="col-12 mt-4">
                      <button 
                        type="submit" 
                        className="btn btn-primary btn-lg"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Sending...
                          </>
                        ) : (
                          'Send Message'
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Map Section */}
      <div className="row mt-5">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-0">
              <h3 className="visually-hidden">Our Location Map</h3>
              {/* In a real app, this would be a Google Map component */}
              <div className="ratio ratio-21x9">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2970.6410512808805!2d-87.62774138485442!3d41.88570827922139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2ca3e2d94695%3A0x4c7a090f766621c9!2sChicago%2C%20IL%2060601!5e0!3m2!1sen!2sus!4v1615822045599!5m2!1sen!2sus" 
                  width="600" 
                  height="450" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy"
                  title="ChemShop Location Map"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <div className="row mt-5">
        <div className="col-12 text-center mb-4">
          <h2>Frequently Asked Questions</h2>
          <p className="lead">
            Find quick answers to common questions
          </p>
        </div>
        
        <div className="col-lg-6 mb-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h5><i className="bi bi-question-circle text-primary me-2"></i>What are your shipping options?</h5>
              <p className="mb-0">
                We offer standard shipping (5-7 business days), expedited shipping (2-3 business days), and overnight shipping. Shipping costs vary based on the weight, dimensions, and hazard level of the products ordered.
              </p>
            </div>
          </div>
        </div>
        
        <div className="col-lg-6 mb-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h5><i className="bi bi-question-circle text-primary me-2"></i>Do you provide Safety Data Sheets (SDS)?</h5>
              <p className="mb-0">
                Yes, we provide Safety Data Sheets for all chemical products. These can be downloaded from each product page or requested via email at support@chemshop.com.
              </p>
            </div>
          </div>
        </div>
        
        <div className="col-lg-6 mb-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h5><i className="bi bi-question-circle text-primary me-2"></i>What is your return policy?</h5>
              <p className="mb-0">
                We accept returns within 30 days of purchase for unopened products in their original packaging. Hazardous materials have special return requirements. Please contact customer service for return authorization.
              </p>
            </div>
          </div>
        </div>
        
        <div className="col-lg-6 mb-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h5><i className="bi bi-question-circle text-primary me-2"></i>Do you offer discounts for bulk orders?</h5>
              <p className="mb-0">
                Yes, we offer volume discounts for bulk orders. Please contact our sales team at sales@chemshop.com or call (123) 456-7890 for a customized quote.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact; 
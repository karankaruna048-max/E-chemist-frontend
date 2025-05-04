import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    
    // Clear errors for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null
      });
    }
  };
  
  const validateForm = () => {
    const newErrors = {};
    
    // Validate first name
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    // Validate last name
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    // Validate email
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    // Validate password
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    // Validate confirm password
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    // Validate terms
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must accept the terms and conditions';
    }
    
    return newErrors;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Submit form
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // In a real app, you would register the user with your backend
      console.log('Registration form submitted:', formData);
      
      // Redirect to login page
      navigate('/login', { state: { registrationSuccess: true } });
    }, 1500);
  };
  
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-lg-5">
              <div className="text-center mb-4">
                <h1 className="h3">Create Your Account</h1>
                <p className="text-muted">
                  Join ChemShop for access to premium chemicals and lab supplies
                </p>
              </div>
              
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="firstName" className="form-label">First Name*</label>
                    <input 
                      type="text" 
                      className={`form-control ${errors.firstName ? 'is-invalid' : ''}`} 
                      id="firstName" 
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                    />
                    {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                  </div>
                  
                  <div className="col-md-6">
                    <label htmlFor="lastName" className="form-label">Last Name*</label>
                    <input 
                      type="text" 
                      className={`form-control ${errors.lastName ? 'is-invalid' : ''}`} 
                      id="lastName" 
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                    />
                    {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                  </div>
                  
                  <div className="col-12">
                    <label htmlFor="email" className="form-label">Email Address*</label>
                    <input 
                      type="email" 
                      className={`form-control ${errors.email ? 'is-invalid' : ''}`} 
                      id="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>
                  
                  <div className="col-12">
                    <label htmlFor="password" className="form-label">Password*</label>
                    <div className="input-group">
                      <input 
                        type={showPassword ? "text" : "password"} 
                        className={`form-control ${errors.password ? 'is-invalid' : ''}`} 
                        id="password" 
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                      />
                      <button 
                        className="btn btn-outline-secondary" 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        <i className={`bi bi-eye${showPassword ? '-slash' : ''}`}></i>
                      </button>
                      {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                    </div>
                    <div className="form-text">
                      Password must be at least 8 characters long.
                    </div>
                  </div>
                  
                  <div className="col-12">
                    <label htmlFor="confirmPassword" className="form-label">Confirm Password*</label>
                    <input 
                      type="password" 
                      className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`} 
                      id="confirmPassword" 
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                    />
                    {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
                  </div>
                  
                  <div className="col-12">
                    <div className={`form-check ${errors.agreeTerms ? 'is-invalid' : ''}`}>
                      <input 
                        className="form-check-input" 
                        type="checkbox" 
                        id="agreeTerms" 
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleChange}
                      />
                      <label className="form-check-label" htmlFor="agreeTerms">
                        I agree to the <a href="#">Terms of Service</a>, <a href="#">Privacy Policy</a>, and <a href="#">Safety Guidelines</a>
                      </label>
                      {errors.agreeTerms && <div className="invalid-feedback">{errors.agreeTerms}</div>}
                    </div>
                  </div>
                  
                  <div className="col-12 mt-2">
                    <div className="alert alert-info small">
                      <i className="bi bi-info-circle me-2"></i>
                      For safety reasons, we may require additional verification for accounts purchasing hazardous chemicals.
                    </div>
                  </div>
                  
                  <div className="col-12 mt-2">
                    <div className="d-grid">
                      <button 
                        type="submit" 
                        className="btn btn-primary btn-lg"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Creating Account...
                          </>
                        ) : (
                          'Create Account'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
              
              <div className="text-center mt-4">
                <p className="mb-0">
                  Already have an account? <Link to="/login" className="fw-semibold">Sign in</Link>
                </p>
              </div>
              
              <hr className="my-4" />
              
              <div className="d-flex justify-content-center gap-3">
                <button className="btn btn-outline-primary">
                  <i className="bi bi-google me-2"></i>
                  Sign up with Google
                </button>
                <button className="btn btn-outline-primary">
                  <i className="bi bi-facebook me-2"></i>
                  Sign up with Facebook
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register; 
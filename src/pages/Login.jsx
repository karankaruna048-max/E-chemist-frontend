import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // For the forgot password modal
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [forgotLoading, setForgotLoading] = useState(false);
  
  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // In a real app, this would be an API call to authenticate the user
      // For demo purposes, let's use demo@chemshop.com / password123
      if (email === 'demo@chemshop.com' && password === 'password123') {
        // Success! Redirect to home or last visited page
        navigate('/');
      } else {
        setError('Invalid email or password. Please try again.');
      }
      
      setIsLoading(false);
    }, 1000);
  };
  
  const handleForgotPassword = (e) => {
    e.preventDefault();
    setForgotLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // In a real app, this would send a password reset email
      setResetSent(true);
      setForgotLoading(false);
    }, 1000);
  };
  
  const handleDemoLogin = () => {
    setEmail('demo@chemshop.com');
    setPassword('password123');
  };
  
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 p-lg-5">
              <div className="text-center mb-4">
                <h1 className="h3">Welcome Back</h1>
                <p className="text-muted">
                  Sign in to your ChemShop account
                </p>
              </div>
              
              {error && (
                <div className="alert alert-danger" role="alert">
                  <i className="bi bi-exclamation-circle me-2"></i>
                  {error}
                </div>
              )}
              
              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    className="form-control form-control-lg" 
                    id="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                
                <div className="mb-3">
                  <div className="d-flex justify-content-between">
                    <label htmlFor="password" className="form-label">Password</label>
                    <button 
                      type="button" 
                      className="btn btn-link p-0 text-decoration-none"
                      onClick={() => setShowForgotPassword(true)}
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="input-group">
                    <input 
                      type={showPassword ? "text" : "password"} 
                      className="form-control form-control-lg" 
                      id="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button 
                      className="btn btn-outline-secondary" 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <i className={`bi bi-eye${showPassword ? '-slash' : ''}`}></i>
                    </button>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="form-check">
                    <input 
                      className="form-check-input" 
                      type="checkbox" 
                      id="rememberMe" 
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <label className="form-check-label" htmlFor="rememberMe">
                      Keep me signed in
                    </label>
                  </div>
                </div>
                
                <div className="d-grid mb-3">
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Signing In...
                      </>
                    ) : (
                      'Sign In'
                    )}
                  </button>
                </div>
                
                <div className="d-grid">
                  <button 
                    type="button" 
                    className="btn btn-outline-secondary"
                    onClick={handleDemoLogin}
                  >
                    Demo Login
                  </button>
                </div>
              </form>
              
              <div className="text-center mt-4">
                <p className="mb-0">
                  Don't have an account? <Link to="/register" className="fw-semibold">Create one</Link>
                </p>
              </div>
              
              <hr className="my-4" />
              
              <div className="d-flex justify-content-center gap-3">
                <button className="btn btn-outline-primary">
                  <i className="bi bi-google me-2"></i>
                  Sign in with Google
                </button>
                <button className="btn btn-outline-primary">
                  <i className="bi bi-facebook me-2"></i>
                  Sign in with Facebook
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Reset Password</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => {
                    setShowForgotPassword(false);
                    setResetSent(false);
                    setForgotEmail('');
                  }}
                ></button>
              </div>
              <div className="modal-body">
                {resetSent ? (
                  <div className="text-center py-4">
                    <div className="display-1 text-success mb-4">
                      <i className="bi bi-envelope-check"></i>
                    </div>
                    <h4>Password Reset Email Sent</h4>
                    <p className="mb-0">
                      We've sent instructions to reset your password to <strong>{forgotEmail}</strong>. Please check your email inbox.
                    </p>
                  </div>
                ) : (
                  <>
                    <p>
                      Enter your email address below and we'll send you instructions to reset your password.
                    </p>
                    <form onSubmit={handleForgotPassword}>
                      <div className="mb-3">
                        <label htmlFor="forgotEmail" className="form-label">Email Address</label>
                        <input 
                          type="email" 
                          className="form-control" 
                          id="forgotEmail" 
                          value={forgotEmail}
                          onChange={(e) => setForgotEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="d-grid">
                        <button 
                          type="submit" 
                          className="btn btn-primary"
                          disabled={forgotLoading}
                        >
                          {forgotLoading ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                              Sending...
                            </>
                          ) : (
                            'Send Reset Link'
                          )}
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => {
                    setShowForgotPassword(false);
                    setResetSent(false);
                    setForgotEmail('');
                  }}
                >
                  {resetSent ? 'Close' : 'Cancel'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login; 
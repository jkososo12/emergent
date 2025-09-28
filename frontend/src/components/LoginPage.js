import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  LogIn, Mail, Lock, Eye, EyeOff, 
  CheckCircle, AlertCircle, UserPlus, Shield 
} from 'lucide-react';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

const LoginPage = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/api/members/login`, formData);
      
      setSubmitStatus({ 
        type: 'success', 
        message: 'Login successful! Welcome back to Nexus Team!' 
      });
      
      // Call parent login handler
      if (onLogin) {
        onLogin(response.data.access_token, response.data.member);
      }
      
      // Redirect to dashboard or home
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);

    } catch (error) {
      setSubmitStatus({ 
        type: 'error', 
        message: error.response?.data?.detail || 'Login failed. Please check your credentials.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-md mx-auto px-4">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-nexus-primary to-nexus-secondary rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold font-gaming text-transparent bg-clip-text bg-gradient-to-r from-nexus-primary to-nexus-secondary mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-400">Sign in to your Nexus Team account</p>
        </div>

        <div className="card-gaming">
          {submitStatus && (
            <div className={`p-4 rounded-lg flex items-center space-x-3 mb-6 ${
              submitStatus.type === 'success' 
                ? 'bg-nexus-success/20 border border-nexus-success/30' 
                : 'bg-nexus-error/20 border border-nexus-error/30'
            }`}>
              {submitStatus.type === 'success' 
                ? <CheckCircle className="w-5 h-5 text-nexus-success" />
                : <AlertCircle className="w-5 h-5 text-nexus-error" />
              }
              <span className={submitStatus.type === 'success' ? 'text-nexus-success' : 'text-nexus-error'}>
                {submitStatus.message}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <div className="relative">
                <Mail className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input-gaming w-full pl-10"
                  required
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="input-gaming w-full pl-10 pr-10"
                  required
                  placeholder="Your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-nexus-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  className="w-4 h-4 rounded border-nexus-primary/30 bg-nexus-dark/50 text-nexus-primary focus:ring-nexus-primary focus:ring-2"
                />
                <label htmlFor="remember" className="ml-2 text-sm text-gray-400">
                  Remember me
                </label>
              </div>
              <button
                type="button"
                className="text-sm text-nexus-primary hover:text-nexus-secondary transition-colors"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`btn-primary w-full py-3 ${
                isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Signing In...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <LogIn className="w-5 h-5" />
                  <span>Sign In</span>
                </div>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-nexus-primary/20">
            <p className="text-center text-gray-400">
              Don't have an account?{' '}
              <Link 
                to="/recruitment" 
                className="text-nexus-primary hover:text-nexus-secondary transition-colors font-medium"
              >
                Join Nexus Team
              </Link>
            </p>
          </div>
        </div>

        {/* Quick Login Info */}
        <div className="mt-8 space-y-4">
          <div className="card-gaming text-center bg-nexus-primary/5 border-nexus-primary/20">
            <UserPlus className="w-8 h-8 text-nexus-primary mx-auto mb-3" />
            <h3 className="font-bold mb-2">New to Nexus Team?</h3>
            <p className="text-gray-400 text-sm mb-4">
              Join our elite gaming community and unlock exclusive features
            </p>
            <Link to="/recruitment" className="btn-secondary text-sm py-2 px-4 inline-flex items-center space-x-2">
              <UserPlus className="w-4 h-4" />
              <span>Join Now</span>
            </Link>
          </div>

          <div className="text-center text-xs text-gray-500">
            <p>By signing in, you agree to our Terms of Service and Privacy Policy</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
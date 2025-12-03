/**
 * Register Component
 * User registration form
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiMail, FiLock, FiUser, FiX, FiArrowLeft, FiEye, FiEyeOff } from 'react-icons/fi';

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    studentId: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.email || !formData.password || !formData.firstName || !formData.lastName) {
      setError('Please fill in all required fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { confirmPassword, ...registerData } = formData;
      console.log('Attempting registration with:', { email: registerData.email });
      await register(registerData);
      navigate('/');
    } catch (err) {
      console.error('Registration error:', err);
      const errorMessage = err?.message || 'Registration failed. Please try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white py-12 px-4">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden relative">
        {/* Close/Back Button */}
        <button
          onClick={() => navigate('/about')}
          className="absolute top-6 right-6 z-10 p-2 rounded-full hover:bg-gray-100 transition-colors group"
          title="Back to About"
        >
          <FiX className="w-6 h-6 text-gray-600 group-hover:text-maroon-600" />
        </button>
        <div className="flex flex-col md:flex-row">
          {/* Left Panel - Maroon Gradient */}
          <div className="md:w-1/2 bg-gradient-to-br from-maroon-600 via-maroon-700 to-maroon-900 p-12 text-white flex flex-col justify-center relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-10 left-10 w-40 h-40 bg-gold-500/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <h1 className="text-5xl font-bold mb-4 slide-in-left">Sign Up</h1>
              <p className="text-2xl text-maroon-100 mb-8 slide-in-left" style={{animationDelay: '0.1s'}}>
                Unimart is much better when
              </p>
              <p className="text-2xl text-maroon-100 mb-12 slide-in-left" style={{animationDelay: '0.2s'}}>
                you have an account
              </p>
              <p className="text-xl text-maroon-200 slide-in-left" style={{animationDelay: '0.3s'}}>
                Get yourself one
              </p>
              
              {/* Logo */}
              <div className="mt-16 flex items-center space-x-3 slide-in-left" style={{animationDelay: '0.4s'}}>
                <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-2xl">U</span>
                </div>
                <span className="text-3xl font-bold">Unimart</span>
              </div>
            </div>
          </div>

          {/* Right Panel - Form */}
          <div className="md:w-1/2 p-12 bg-white">
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                  {typeof error === 'string' ? error : error.message}
                  {error.errors && (
                    <ul className="mt-2 list-disc list-inside">
                      {error.errors.map((e, idx) => (
                        <li key={idx}>{e.field}: {e.message}</li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Username
                </label>
                <input
                  name="firstName"
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-maroon-600 focus:outline-none transition-colors text-gray-800"
                  placeholder="nickname_56"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Last Name
                </label>
                <input
                  name="lastName"
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-maroon-600 focus:outline-none transition-colors text-gray-800"
                  placeholder="Doe"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  E-mail
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-maroon-600 focus:outline-none transition-colors text-gray-800"
                  placeholder="yourmail@mail.com"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-4 py-3 pr-12 border-b-2 border-gray-300 focus:border-maroon-600 focus:outline-none transition-colors text-gray-800"
                    placeholder="••••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-maroon-600 transition-colors"
                  >
                    {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Repeat Password
                </label>
                <div className="relative">
                  <input
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full px-4 py-3 pr-12 border-b-2 border-gray-300 focus:border-maroon-600 focus:outline-none transition-colors text-gray-800"
                    placeholder="••••••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-maroon-600 transition-colors"
                  >
                    {showConfirmPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                  </button>
                </div>
              </div>

              <input
                name="studentId"
                type="hidden"
                value={formData.studentId}
              />

              <div className="flex items-center pt-4">
                <input
                  id="terms"
                  type="checkbox"
                  required
                  className="w-5 h-5 text-maroon-600 border-gray-300 rounded focus:ring-maroon-500"
                />
                <label htmlFor="terms" className="ml-3 text-sm text-gray-600">
                  By signing Up, I agree with{' '}
                  <Link to="/terms" className="text-gold-600 hover:text-gold-700 font-medium">
                    terms and conditions
                  </Link>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-maroon-600 hover:bg-maroon-700 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                {loading ? 'Creating account...' : 'Sign Up'}
              </button>

              <div className="text-center pt-4">
                <span className="text-gray-500">or </span>
                <Link to="/login" className="text-maroon-600 hover:text-maroon-700 font-semibold">
                  Log in
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

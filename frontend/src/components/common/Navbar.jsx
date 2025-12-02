/**
 * Navbar Component
 * Navigation bar with cart, search, and user menu
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { FiShoppingCart, FiUser, FiSearch, FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-maroon-600 to-gold-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">U</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-maroon-600 to-gold-600 bg-clip-text text-transparent">Unimart</span>
          </Link>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-maroon-500"
              />
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </form>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/products" className="text-gray-700 hover:text-maroon-600 transition">
              Products
            </Link>
            <Link to="/courses" className="text-gray-700 hover:text-maroon-600 transition">
              Course Materials
            </Link>
            <div className="relative group">
              <button className="text-gray-700 hover:text-maroon-600 transition">
                Services
              </button>
              <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 slide-down">
                <Link to="/rental" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Rent Textbooks
                </Link>
                <Link to="/sell" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Sell Textbooks
                </Link>
                <Link to="/discounts" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                  Student Discounts
                </Link>
              </div>
            </div>
            <Link to="/about" className="text-gray-700 hover:text-maroon-600 transition">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-maroon-600 transition">
              Contact
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative text-gray-700 hover:text-maroon-600 transition">
              <FiShoppingCart size={24} />
              {cart.summary.itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.summary.itemCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 text-gray-700 hover:text-maroon-600">
                  <FiUser size={24} />
                  <span>{user?.firstName}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 slide-down">
                  <Link to="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                    My Profile
                  </Link>
                  <Link to="/orders" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                    My Orders
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary">
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <form onSubmit={handleSearch} className="mb-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </form>
            <Link to="/products" className="block py-2 text-gray-700 hover:text-maroon-600">
              Products
            </Link>
            <Link to="/courses" className="block py-2 text-gray-700 hover:text-maroon-600">
              Course Materials
            </Link>
            <Link to="/rental" className="block py-2 text-gray-700 hover:text-maroon-600">
              Rent Textbooks
            </Link>
            <Link to="/sell" className="block py-2 text-gray-700 hover:text-maroon-600">
              Sell Textbooks
            </Link>
            <Link to="/discounts" className="block py-2 text-gray-700 hover:text-maroon-600">
              Student Discounts
            </Link>
            <Link to="/about" className="block py-2 text-gray-700 hover:text-maroon-600">
              About
            </Link>
            <Link to="/contact" className="block py-2 text-gray-700 hover:text-maroon-600">
              Contact
            </Link>
            <Link to="/cart" className="block py-2 text-gray-700 hover:text-maroon-600">
              Cart ({cart.summary.itemCount})
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="block py-2 text-gray-700 hover:text-maroon-600">
                  My Profile
                </Link>
                <Link to="/orders" className="block py-2 text-gray-700 hover:text-maroon-600">
                  My Orders
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="block py-2 text-gray-700 hover:text-maroon-600">
                    Admin Dashboard
                  </Link>
                )}
                <button onClick={handleLogout} className="block py-2 text-red-600">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="block py-2 text-maroon-600 font-medium">
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

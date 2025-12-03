/**
 * Checkout Page
 * Order checkout and payment
 */

import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiPackage, FiCreditCard, FiTruck, FiLock, FiShield } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import api from '../services/api';

const CheckoutPage = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    addressLine1: '',
    city: '',
    postalCode: '',
    paymentMethod: 'card'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/orders/checkout', {
        shippingAddress: formData,
        paymentMethod: formData.paymentMethod
      });

      await clearCart();
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (error) {
      toast.error(error.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { icon: FiShoppingCart, label: 'Cart', active: false },
    { icon: FiPackage, label: 'Details', active: true },
    { icon: FiCreditCard, label: 'Payment', active: false },
    { icon: FiTruck, label: 'Delivery', active: false }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-maroon-600 via-gold-700 to-gold-500 text-white py-12">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-float\" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full mb-4">
              <FiCreditCard className="inline mr-2" />
              <span className="text-sm font-semibold">Secure Checkout</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold mb-4">
              Complete Your Order
            </h1>
            <p className="text-xl text-gray-100 max-w-2xl mx-auto">
              We use secure encryption to protect your information
            </p>
          </motion.div>

          {/* Progress Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center items-center gap-4 mt-8"
          >
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                  step.active
                    ? 'bg-white text-maroon-600 shadow-lg'
                    : 'bg-white/20 backdrop-blur-lg text-white'
                }`}>
                  <step.icon className="w-5 h-5" />
                  <span className="font-semibold hidden sm:inline">{step.label}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className="w-8 h-0.5 bg-white/30"></div>
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-4 relative z-10">
          <button
            type="button"
            onClick={() => navigate('/cart')}
            className="inline-flex items-center gap-2 text-maroon-600 hover:text-maroon-700 font-semibold"
          >
            <FiShoppingCart /> Back to Cart
          </button>
        </div>
        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center gap-2 mb-6">
                <FiPackage className="w-6 h-6 text-maroon-600" />
                <h2 className="text-2xl font-bold text-gray-900">Shipping Information</h2>
              </div>
            
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-maroon-500 focus:ring-4 focus:ring-maroon-100 transition-all"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-maroon-500 focus:ring-4 focus:ring-maroon-100 transition-all"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Address"
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-maroon-500 focus:ring-4 focus:ring-maroon-100 transition-all"
                  value={formData.addressLine1}
                  onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                />
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="City"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-maroon-500 focus:ring-4 focus:ring-maroon-100 transition-all"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Postal Code"
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-maroon-500 focus:ring-4 focus:ring-maroon-100 transition-all"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  />
                </div>
              
                <div className="flex items-center gap-2 mt-8 mb-4">
                  <FiCreditCard className="w-6 h-6 text-maroon-600" />
                  <h2 className="text-2xl font-bold text-gray-900">Payment Method</h2>
                </div>
                <select
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-maroon-500 focus:ring-4 focus:ring-maroon-100 transition-all bg-white"
                  value={formData.paymentMethod}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                >
                  <option value="card">Credit/Debit Card</option>
                  <option value="gcash">GCash</option>
                  <option value="cash">Cash on Delivery</option>
                </select>

                <div className="flex items-center gap-2 mt-6 p-4 bg-green-50 rounded-xl">
                  <FiShield className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-green-700">Your payment information is encrypted and secure</span>
                </div>

                <button 
                  type="submit" 
                  disabled={loading} 
                  className="w-full mt-6 px-8 py-4 bg-gradient-to-r from-maroon-600 to-gold-600 text-white rounded-xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <FiLock />
                      Place Order Securely
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-xl p-8 h-fit"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                <span className="text-gray-600">Items ({cart.summary.itemCount})</span>
                <span className="font-semibold text-gray-900">₱{cart.summary.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                <span className="text-gray-600">Tax (12%)</span>
                <span className="font-semibold text-gray-900">₱{(cart.summary.total * 0.12).toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                <span className="text-gray-600">Shipping</span>
                <span className={`font-semibold ${cart.summary.total >= 1000 ? 'text-green-600' : 'text-gray-900'}`}>
                  {cart.summary.total >= 1000 ? 'FREE' : '₱100.00'}
                </span>
              </div>
              {cart.summary.total >= 1000 && (
                <div className="flex items-center gap-2 p-3 bg-green-50 rounded-xl">
                  <FiTruck className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-green-700 font-medium">Free shipping unlocked!</span>
                </div>
              )}
              <div className="border-t-2 border-gray-200 pt-4 mt-4">
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-maroon-600">
                    ₱{(cart.summary.total * 1.12 + (cart.summary.total >= 1000 ? 0 : 100)).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-2">Why shop with us?</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <FiShield className="w-4 h-4 text-maroon-600" />
                  Secure payment processing
                </li>
                <li className="flex items-center gap-2">
                  <FiTruck className="w-4 h-4 text-maroon-600" />
                  Fast & reliable delivery
                </li>
                <li className="flex items-center gap-2">
                  <FiLock className="w-4 h-4 text-maroon-600" />
                  100% buyer protection
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;

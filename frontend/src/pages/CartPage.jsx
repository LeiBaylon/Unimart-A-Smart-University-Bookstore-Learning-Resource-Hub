/**
 * Cart Page
 * Shopping cart management
 */

import React from 'react';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiPackage, FiCreditCard, FiTruck } from 'react-icons/fi';
import CartPanel from '../components/cart/CartPanel';

const CartPage = () => {
  const steps = [
    { icon: FiShoppingCart, label: 'Cart', active: true },
    { icon: FiPackage, label: 'Details', active: false },
    { icon: FiCreditCard, label: 'Payment', active: false },
    { icon: FiTruck, label: 'Delivery', active: false }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-maroon-600 via-gold-700 to-gold-500 text-white py-12">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full mb-4">
              <FiShoppingCart className="inline mr-2" />
              <span className="text-sm font-semibold">Your Cart</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold mb-4">
              Shopping Cart
            </h1>
            <p className="text-xl text-gray-100 max-w-2xl mx-auto">
              Review your items and proceed to checkout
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

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <CartPanel />
        </motion.div>
      </div>
    </div>
  );
};

export default CartPage;

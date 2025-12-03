import React from 'react';
import { motion } from 'framer-motion';

const TermsAndConditionsPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-maroon-600 to-gold-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold">Terms and Conditions</h1>
          <p className="text-lg text-gray-100 mt-2">Please read these terms carefully</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-gray-50 rounded-2xl shadow p-8 space-y-6">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h2 className="text-2xl font-semibold text-gray-900">1. Introduction</h2>
            <p className="text-gray-700 mt-2">
              Welcome to Unimart. By using our website and services, you agree to these Terms and Conditions.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h2 className="text-2xl font-semibold text-gray-900">2. Accounts</h2>
            <p className="text-gray-700 mt-2">
              You are responsible for maintaining the confidentiality of your account and password and for all activities under your account.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h2 className="text-2xl font-semibold text-gray-900">3. Orders and Payments</h2>
            <p className="text-gray-700 mt-2">
              All orders are subject to acceptance. Prices and availability are subject to change without notice.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <h2 className="text-2xl font-semibold text-gray-900">4. Returns and Refunds</h2>
            <p className="text-gray-700 mt-2">
              Please refer to our Returns Policy for details on returns and refunds.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <h2 className="text-2xl font-semibold text-gray-900">5. Contact</h2>
            <p className="text-gray-700 mt-2">
              For any questions about these terms, contact us via the Contact page.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditionsPage;

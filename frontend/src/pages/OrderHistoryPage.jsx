/**
 * Order History Page
 * User's past orders
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiPackage, FiClock, FiTruck, FiCheckCircle, FiXCircle, FiShoppingBag } from 'react-icons/fi';
import api from '../services/api';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders');
      setOrders(response.data.orders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusInfo = (status) => {
    const statusMap = {
      pending: { 
        color: 'from-yellow-400 to-orange-500', 
        icon: FiClock, 
        label: 'Pending',
        bg: 'bg-yellow-100',
        text: 'text-yellow-800'
      },
      processing: { 
        color: 'from-blue-400 to-indigo-500', 
        icon: FiPackage, 
        label: 'Processing',
        bg: 'bg-maroon-100',
        text: 'text-blue-800'
      },
      shipped: { 
        color: 'from-purple-400 to-pink-500', 
        icon: FiTruck, 
        label: 'Shipped',
        bg: 'bg-purple-100',
        text: 'text-purple-800'
      },
      delivered: { 
        color: 'from-green-400 to-emerald-500', 
        icon: FiCheckCircle, 
        label: 'Delivered',
        bg: 'bg-green-100',
        text: 'text-green-800'
      },
      cancelled: { 
        color: 'from-red-400 to-pink-500', 
        icon: FiXCircle, 
        label: 'Cancelled',
        bg: 'bg-red-100',
        text: 'text-red-800'
      }
    };
    return statusMap[status] || statusMap.pending;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-maroon-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading your orders...</p>
        </div>
      </div>
    );
  }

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
            className="text-center"
          >
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full mb-4">
              <FiShoppingBag className="inline mr-2" />
              <span className="text-sm font-semibold">Order History</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold mb-4">
              My Orders
            </h1>
            <p className="text-xl text-gray-100 max-w-2xl mx-auto">
              Track and manage all your purchases in one place
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="bg-white rounded-3xl shadow-xl p-12 max-w-md mx-auto">
              <FiShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">No orders yet</h3>
              <p className="text-gray-600 mb-6">Start shopping to see your orders here</p>
              <a
                href="/products"
                className="inline-block px-8 py-4 bg-gradient-to-r from-maroon-600 to-gold-600 text-white rounded-xl font-semibold hover:shadow-xl transform hover:scale-105 transition-all"
              >
                Browse Products
              </a>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, index) => {
              const statusInfo = getStatusInfo(order.status);
              const StatusIcon = statusInfo.icon;
              
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
                >
                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{order.order_number}</h3>
                        <p className="text-sm text-gray-600 flex items-center gap-2 mt-1">
                          <FiClock className="w-4 h-4" />
                          {new Date(order.created_at).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </p>
                      </div>
                      <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${statusInfo.bg}`}>
                        <StatusIcon className={`w-5 h-5 ${statusInfo.text}`} />
                        <span className={`font-semibold ${statusInfo.text}`}>
                          {statusInfo.label}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-2 text-gray-600">
                        <FiPackage className="w-5 h-5" />
                        <span className="font-medium">{order.item_count} items</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Total Amount</div>
                        <div className="text-2xl font-bold text-maroon-600">
                          ₱{parseFloat(order.total).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className={`h-2 bg-gradient-to-r ${statusInfo.color}`}></div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistoryPage;

/**
 * Admin Page
 * Admin dashboard and management
 */

import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminPage = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get('/admin/dashboard');
      setDashboard(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card bg-primary-50">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Total Orders</h3>
          <p className="text-3xl font-bold text-maroon-600">
            {dashboard?.statistics.totalOrders || 0}
          </p>
        </div>
        <div className="card bg-green-50">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Total Revenue</h3>
          <p className="text-3xl font-bold text-green-600">
            ₱{parseFloat(dashboard?.statistics.totalRevenue || 0).toFixed(2)}
          </p>
        </div>
        <div className="card bg-blue-50">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Total Products</h3>
          <p className="text-3xl font-bold text-maroon-600">
            {dashboard?.statistics.totalProducts || 0}
          </p>
        </div>
        <div className="card bg-yellow-50">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Low Stock Items</h3>
          <p className="text-3xl font-bold text-yellow-600">
            {dashboard?.statistics.lowStockCount || 0}
          </p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Manage Products</h3>
          <button className="btn btn-primary w-full">View Products</button>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Manage Orders</h3>
          <button className="btn btn-primary w-full">View Orders</button>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">View Reports</h3>
          <button className="btn btn-primary w-full">Sales Report</button>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;

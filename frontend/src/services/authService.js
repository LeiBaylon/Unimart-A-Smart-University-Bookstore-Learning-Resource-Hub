/**
 * Authentication Service
 * API calls for authentication
 */

import api from './api';

export const authService = {
  /**
   * Register new user
   */
  register: async (userData) => {
    try {
      console.log('authService: Sending registration request...', { email: userData.email });
      const response = await api.post('/auth/register', userData);
      console.log('authService: Registration response:', response);
      
      if (response.status === 'success' && response.data) {
        const { token, user } = response.data;
        
        // Store token and user data
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        
        console.log('authService: Stored token and user in localStorage');
        return response.data;
      } else {
        throw new Error(response.message || 'Registration failed');
      }
    } catch (error) {
      console.error('authService: Registration error:', error);
      throw error;
    }
  },

  /**
   * Login user
   */
  login: async (credentials) => {
    try {
      console.log('authService: Sending login request...', { email: credentials.email });
      const response = await api.post('/auth/login', credentials);
      console.log('authService: Login response:', response);
      
      if (response.status === 'success' && response.data) {
        const { token, user } = response.data;
        
        // Store token and user data
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        
        console.log('authService: Stored token and user in localStorage');
        return response.data;
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (error) {
      console.error('authService: Login error:', error);
      // Extract error message from various possible error formats
      const errorMessage = error?.message || error?.error || 'Login failed. Please try again.';
      throw new Error(errorMessage);
    }
  },

  /**
   * Logout user
   */
  logout: () => {
    console.log('authService: Logging out user');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  /**
   * Get current user
   */
  getCurrentUser: () => {
    try {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error('authService: Error getting current user:', error);
      return null;
    }
  },

  /**
   * Get user profile
   */
  getProfile: async () => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      console.error('authService: Error getting profile:', error);
      throw error;
    }
  },

  /**
   * Update profile
   */
  updateProfile: async (updates) => {
    try {
      const response = await api.put('/auth/profile', updates);
      
      if (response.status === 'success' && response.data) {
        // Update stored user data
        const currentUser = authService.getCurrentUser();
        const updatedUser = { ...currentUser, ...response.data.user };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        return response.data;
      }
      
      return response.data;
    } catch (error) {
      console.error('authService: Error updating profile:', error);
      throw error;
    }
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  /**
   * Check if user is admin
   */
  isAdmin: () => {
    const user = authService.getCurrentUser();
    return user && (user.role === 'admin' || user.role === 'super_admin');
  }
};

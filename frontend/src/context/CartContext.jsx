/**
 * Cart Context
 * Global state management for shopping cart
 */

import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

// Local storage cart key
const CART_STORAGE_KEY = 'unimart_cart';

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], summary: { total: 0, itemCount: 0 } });
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  // Load cart from localStorage on mount
  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      // Load from localStorage for non-authenticated users
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        try {
          const parsedCart = JSON.parse(savedCart);
          setCart(parsedCart);
        } catch (error) {
          console.error('Error parsing cart from localStorage:', error);
        }
      }
    }
  }, [isAuthenticated]);

  // Save cart to localStorage whenever it changes (for non-authenticated users)
  useEffect(() => {
    if (!isAuthenticated && cart.items.length > 0) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    }
  }, [cart, isAuthenticated]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await api.get('/cart');
      // api interceptor returns response.data already
      setCart(response);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (product, quantity = 1, isRental = false) => {
    try {
      console.log('Adding to cart:', { product, quantity, isRental, isAuthenticated });
      
      // Validate product data
      if (!product) {
        console.error('Product is null or undefined');
        throw new Error('Invalid product data');
      }
      
      if (typeof product === 'object' && !product.id) {
        console.error('Product object missing id:', product);
        throw new Error('Product must have an id');
      }
      
      if (isAuthenticated) {
        // For authenticated users, use API
        const productId = typeof product === 'object' ? product.id : product;
        const productName = typeof product === 'object' ? product.name : 'Product';
        console.log('Posting to API with productId:', productId);
        
        const response = await api.post('/cart', { productId, quantity, isRental });
        console.log('API response:', response);
        
        await fetchCart();
        
        // Show success notification
        toast.success(`${productName} added to cart!`);
      } else {
        // For non-authenticated users, use localStorage
        const productData = typeof product === 'object' ? product : { id: product };
        const productName = productData.name || 'Product';
        console.log('Using localStorage with product:', productData);
        
        // Update cart state
        setCart(prevCart => {
          const currentItems = Array.isArray(prevCart?.items) ? prevCart.items : [];
          const existingItemIndex = currentItems.findIndex(
            item => (item.product?.id === productData.id) || (item.id === productData.id)
          );

          let newItems;
          if (existingItemIndex > -1) {
            // Update quantity if item exists
            newItems = [...currentItems];
            newItems[existingItemIndex] = {
              ...newItems[existingItemIndex],
              quantity: (newItems[existingItemIndex].quantity || 0) + quantity
            };
          } else {
            // Add new item
            newItems = [
              ...currentItems,
              {
                id: productData.id,
                product: productData,
                quantity,
                isRental,
                price: productData.price || 0
              }
            ];
          }

          // Calculate summary
          const itemCount = newItems.reduce((sum, item) => sum + (item.quantity || 0), 0);
          const total = newItems.reduce(
            (sum, item) => {
              const price = item.product?.price || item.price || 0;
              const qty = item.quantity || 0;
              return sum + (price * qty);
            },
            0
          );
          
          return {
            items: newItems,
            summary: { total, itemCount }
          };
        });
        
        // Show success notification outside of setState
        toast.success(`${productName} added to cart!`);
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      console.error('Error details:', {
        message: error?.message,
        response: error?.response?.data,
        status: error?.response?.status
      });
      
      const errorMessage = typeof error === 'string'
        ? error
        : (error?.message || error?.response?.data?.message || 'Failed to add item to cart');
      toast.error(String(errorMessage));
      // Do not rethrow to avoid uncaught runtime errors in UI
    }
  };

  const updateCartItem = async (cartItemId, quantity) => {
    try {
      if (isAuthenticated) {
        await api.put(`/cart/${cartItemId}`, { quantity });
        await fetchCart();
      } else {
        setCart(prevCart => {
          const newItems = prevCart.items.map(item =>
            (item.id === cartItemId || item.product?.id === cartItemId)
              ? { ...item, quantity }
              : item
          );

          const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);
          const total = newItems.reduce(
            (sum, item) => sum + (item.product?.price || item.price || 0) * item.quantity,
            0
          );

          return {
            items: newItems,
            summary: { total, itemCount }
          };
        });
      }
    } catch (error) {
      console.error('Error updating cart item:', error);
      toast.error('Failed to update cart item');
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      if (isAuthenticated) {
        await api.delete(`/cart/${cartItemId}`);
        await fetchCart();
      } else {
        setCart(prevCart => {
          const newItems = prevCart.items.filter(
            item => item.id !== cartItemId && item.product?.id !== cartItemId
          );

          const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);
          const total = newItems.reduce(
            (sum, item) => sum + (item.product?.price || item.price || 0) * item.quantity,
            0
          );

          return {
            items: newItems,
            summary: { total, itemCount }
          };
        });
      }
      toast.success('Item removed from cart');
    } catch (error) {
      console.error('Error removing from cart:', error);
      toast.error('Failed to remove item from cart');
    }
  };

  const clearCart = async () => {
    try {
      if (isAuthenticated) {
        await api.delete('/cart');
      } else {
        localStorage.removeItem(CART_STORAGE_KEY);
      }
      setCart({ items: [], summary: { total: 0, itemCount: 0 } });
      toast.success('Cart cleared');
    } catch (error) {
      console.error('Error clearing cart:', error);
      toast.error('Failed to clear cart');
    }
  };

  const value = {
    cart,
    loading,
    fetchCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

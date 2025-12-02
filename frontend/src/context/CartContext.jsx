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
      setCart(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (product, quantity = 1, isRental = false) => {
    try {
      console.log('Adding to cart:', { product, quantity, isRental, isAuthenticated });
      
      if (isAuthenticated) {
        // For authenticated users, use API
        const productId = typeof product === 'object' ? product.id : product;
        console.log('Posting to API with productId:', productId);
        await api.post('/cart', { productId, quantity, isRental });
        await fetchCart();
        toast.success(`${typeof product === 'object' ? product.name : 'Product'} added to cart!`);
      } else {
        // For non-authenticated users, use localStorage
        const productData = typeof product === 'object' ? product : { id: product };
        console.log('Using localStorage with product:', productData);
        
        setCart(prevCart => {
          const existingItemIndex = prevCart.items.findIndex(
            item => item.product?.id === productData.id || item.id === productData.id
          );

          let newItems;
          if (existingItemIndex > -1) {
            // Update quantity if item exists
            newItems = [...prevCart.items];
            newItems[existingItemIndex] = {
              ...newItems[existingItemIndex],
              quantity: newItems[existingItemIndex].quantity + quantity
            };
          } else {
            // Add new item
            newItems = [
              ...prevCart.items,
              {
                id: productData.id,
                product: productData,
                quantity,
                isRental,
                price: productData.price
              }
            ];
          }

          // Calculate summary
          const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0);
          const total = newItems.reduce(
            (sum, item) => sum + (item.product?.price || item.price || 0) * item.quantity,
            0
          );

          toast.success(`${productData.name || 'Product'} added to cart!`);
          
          return {
            items: newItems,
            summary: { total, itemCount }
          };
        });
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      console.error('Error details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      toast.error(`Failed to add item to cart: ${error.message || 'Unknown error'}`);
      // Don't throw error to prevent UI disruption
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

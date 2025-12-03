/**
 * Cart Panel Component
 * Shopping cart sidebar/panel
 */

import React, { useEffect, useMemo, useState } from 'react';
import { useCart } from '../../context/CartContext';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const CartPanel = () => {
  const { cart, loading, updateCartItem, removeFromCart } = useCart();
  const [selectedIds, setSelectedIds] = useState(() => new Set(cart.items.map(i => i.id)));

  // Keep selection in sync if cart contents change (e.g., add/remove)
  useEffect(() => {
    setSelectedIds(prev => {
      const next = new Set();
      for (const item of cart.items) {
        // Preserve existing selection when possible
        if (prev.has(item.id)) next.add(item.id);
      }
      // If nothing preserved (first load), select all
      if (next.size === 0 && cart.items.length > 0) {
        return new Set(cart.items.map(i => i.id));
      }
      return next;
    });
  }, [cart.items]);

  const toggleSelected = (id) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const allSelected = useMemo(() => selectedIds.size === cart.items.length, [selectedIds, cart.items.length]);
  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(cart.items.map(i => i.id)));
    }
  };

  const selectedSummary = useMemo(() => {
    const total = cart.items.reduce((sum, item) => {
      if (!selectedIds.has(item.id)) return sum;
      const unit = item.is_rental ? item.rental_price : item.price;
      return sum + unit * item.quantity;
    }, 0);
    const itemCount = cart.items.reduce((cnt, item) => cnt + (selectedIds.has(item.id) ? item.quantity : 0), 0);
    return { total, itemCount };
  }, [cart.items, selectedIds]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP'
    }).format(price);
  };

  const handleQuantityChange = async (cartItemId, currentQuantity, change) => {
    const newQuantity = currentQuantity + change;
    if (newQuantity < 1) return;

    try {
      await updateCartItem(cartItemId, newQuantity);
    } catch (error) {
      alert('Failed to update cart');
    }
  };

  const handleRemove = async (cartItemId) => {
    if (window.confirm('Remove this item from cart?')) {
      try {
        await removeFromCart(cartItemId);
      } catch (error) {
        alert('Failed to remove item');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🛒</div>
        <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
        <p className="text-gray-600 mb-6">Add some products to get started!</p>
        <Link to="/products" className="btn btn-primary">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cart Items */}
      <div className="space-y-4">
        {cart.items.map((item) => (
          <div key={item.id} className="card flex gap-4">
            {/* Select Checkbox */}
            <div className="flex items-start pt-2 z-10">
              <input
                type="checkbox"
                checked={selectedIds.has(item.id)}
                onChange={(e) => {
                  e.stopPropagation();
                  toggleSelected(item.id);
                }}
                aria-label={`Select ${item.name}`}
                className="w-5 h-5 accent-maroon-600 cursor-pointer"
              />
            </div>
            {/* Product Image */}
            <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
              {item.image_url || item.image ? (
                <img
                  src={item.image_url || item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  📦
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-900">{item.name}</h4>
                  {item.is_rental && (
                    <span className="text-sm text-green-600">Rental</span>
                  )}
                </div>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FiTrash2 />
                </button>
              </div>

              <div className="mt-2 flex items-center justify-between">
                {/* Quantity Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                    className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
                  >
                    <FiMinus size={14} />
                  </button>
                  <span className="w-12 text-center font-medium">{item.quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                    className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-100"
                  >
                    <FiPlus size={14} />
                  </button>
                </div>

                {/* Price */}
                <div className="text-right">
                  <div className="font-bold text-maroon-600">
                    {formatPrice((item.is_rental ? item.rental_price : item.price) * item.quantity)}
                  </div>
                  <div className="text-sm text-gray-500">
                    {formatPrice(item.is_rental ? item.rental_price : item.price)} each
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="card bg-gray-50">
        {/* Select All */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={toggleSelectAll}
              className="w-5 h-5 accent-maroon-600"
            />
            <span className="text-gray-700">Select All</span>
          </div>
          <span className="text-sm text-gray-500">Selected Items: {selectedSummary.itemCount}</span>
        </div>
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-gray-700">
            <span>Items ({selectedSummary.itemCount})</span>
            <span>{formatPrice(selectedSummary.total)}</span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>Shipping</span>
            <span className="text-green-600">
              {selectedSummary.total >= 1000 ? 'FREE' : formatPrice(100)}
            </span>
          </div>
          <div className="flex justify-between text-gray-700">
            <span>Tax (12%)</span>
            <span>{formatPrice(selectedSummary.total * 0.12)}</span>
          </div>
          <div className="border-t pt-2 mt-2">
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-maroon-600">
                {formatPrice(
                  selectedSummary.total + 
                  selectedSummary.total * 0.12 + 
                  (selectedSummary.total >= 1000 ? 0 : 100)
                )}
              </span>
            </div>
          </div>
        </div>

        <Link
          to={`/checkout${selectedIds.size ? `?selected=${encodeURIComponent(Array.from(selectedIds).join(','))}` : ''}`}
          className="btn btn-primary w-full"
        >
          Proceed to Checkout
        </Link>
        <Link to="/products" className="btn btn-secondary w-full mt-2">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default CartPanel;

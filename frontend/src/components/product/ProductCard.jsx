/**
 * Product Card Component
 * Displays product information in a card layout
 */

import React, { memo, useMemo, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiStar, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const ProductCard = memo(({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = useCallback(async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }

    try {
      setAdding(true);
      await addToCart(product.id, 1);
      alert('Product added to cart!');
    } catch (error) {
      alert(error.message || 'Failed to add to cart');
    } finally {
      setAdding(false);
    }
  }, [isAuthenticated, addToCart, product.id]);

  const formatPrice = useCallback((price) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP'
    }).format(price);
  }, []);

  return (
    <Link to={`/products/${product.slug || product.id}`} className="block">
      <div className="card hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        {/* Product Image */}
        <div className="relative pb-[100%] bg-gray-200 rounded-t-lg overflow-hidden">
          {product.image_url || product.image ? (
            <img
              src={product.image_url || product.image}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
              <span className="text-4xl">📦</span>
            </div>
          )}
          {product.stock_quantity <= 5 && product.stock_quantity > 0 && (
            <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded text-xs font-bold">
              Low Stock
            </div>
          )}
          {product.stock_quantity === 0 && (
            <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
              Out of Stock
            </div>
          )}
          {product.is_featured && (
            <div className="absolute top-2 left-2 bg-maroon-600 text-white px-2 py-1 rounded text-xs font-bold">
              Featured
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex-1 flex flex-col p-4">
          <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{product.name}</h3>
          
          {product.author && (
            <p className="text-sm text-gray-600 mb-2">by {product.author}</p>
          )}

          {/* Rating */}
          {product.avg_rating > 0 && (
            <div className="flex items-center gap-1 mb-2">
              <FiStar className="text-yellow-500 fill-current" size={16} />
              <span className="text-sm font-medium">{parseFloat(product.avg_rating).toFixed(1)}</span>
              <span className="text-sm text-gray-500">({product.review_count})</span>
            </div>
          )}

          {/* Price */}
          <div className="mt-auto">
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-2xl font-bold text-maroon-600">
                {formatPrice(product.price)}
              </span>
              {product.compare_at_price && product.compare_at_price > product.price && (
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(product.compare_at_price)}
                </span>
              )}
            </div>

            {product.is_rentable && (
              <p className="text-sm text-green-600 mb-2">
                Or rent for {formatPrice(product.rental_price)}/semester
              </p>
            )}

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={product.stock_quantity === 0 || adding}
              className={`w-full btn flex items-center justify-center gap-2 ${
                product.stock_quantity === 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'btn-primary'
              }`}
            >
              <FiShoppingCart />
              {adding ? 'Adding...' : product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
});

export default ProductCard;

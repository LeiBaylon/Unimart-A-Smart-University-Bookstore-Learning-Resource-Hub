import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiShoppingCart, FiHeart, FiShare2, FiStar, FiBook,
  FiPackage, FiTruck, FiShield, FiArrowLeft, FiCheck
} from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [loading, setLoading] = useState(true);

  // Mock product data - replace with API call
  useEffect(() => {
    setTimeout(() => {
      setProduct({
        id: id,
        name: 'Introduction to Computer Science',
        author: 'John Smith',
        publisher: 'Tech Publishers Inc.',
        isbn: '978-0-123456-78-9',
        price: 899.99,
        originalPrice: 1200.00,
        rating: 4.8,
        reviews: 234,
        stock: 15,
        category: 'Textbooks',
        images: [
          'https://images.unsplash.com/photo-1589998059171-988d887df646?w=600&h=800&fit=crop',
          'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&h=800&fit=crop',
          'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&h=800&fit=crop'
        ],
        description: 'A comprehensive introduction to computer science covering fundamental concepts, programming principles, data structures, and algorithms. Perfect for first-year students and beginners.',
        features: [
          'Complete coverage of CS fundamentals',
          'Includes practical coding examples',
          'Online resources and exercises',
          'Updated for latest industry standards',
          'Companion website with video tutorials'
        ],
        specifications: {
          'Edition': '5th Edition',
          'Language': 'English',
          'Pages': '824',
          'Format': 'Paperback',
          'Publication Date': 'January 2024'
        }
      });
      setLoading(false);
    }, 500);
  }, [id]);

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-maroon-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
          <Link to="/products" className="text-maroon-600 hover:text-maroon-700">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 hover:text-maroon-600 mb-8 transition-colors"
        >
          <FiArrowLeft />
          <span>Back to Products</span>
        </motion.button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden p-8">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-cover rounded-2xl mb-4"
              />
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`rounded-xl overflow-hidden border-4 transition-all ${
                      selectedImage === index
                        ? 'border-maroon-600 scale-105'
                        : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img src={image} alt={`View ${index + 1}`} className="w-full h-24 object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div>
              <span className="inline-block px-3 py-1 bg-maroon-100 text-maroon-600 rounded-full text-sm font-semibold mb-4">
                {product.category}
              </span>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-xl text-gray-600">by {product.author}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <FiStar
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600">{product.rating} ({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6">
              <div className="flex items-baseline space-x-4">
                <span className="text-5xl font-bold text-maroon-600">₱{product.price}</span>
                <span className="text-2xl text-gray-400 line-through">₱{product.originalPrice}</span>
                <span className="px-3 py-1 bg-green-500 text-white rounded-full text-sm font-semibold">
                  Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </span>
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2 text-green-600">
              <FiCheck className="w-5 h-5" />
              <span className="font-semibold">{product.stock} items in stock</span>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center space-x-4">
              <label className="text-gray-700 font-semibold">Quantity:</label>
              <div className="flex items-center border-2 border-gray-300 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 text-center py-2 border-none focus:outline-none"
                />
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 px-8 py-4 bg-maroon-600 text-white rounded-xl font-semibold hover:bg-maroon-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <FiShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>
              <button className="px-6 py-4 border-2 border-maroon-600 text-maroon-600 rounded-xl font-semibold hover:bg-maroon-50 transition-all duration-300">
                <FiHeart className="w-5 h-5" />
              </button>
              <button className="px-6 py-4 border-2 border-gray-300 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300">
                <FiShare2 className="w-5 h-5" />
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white rounded-xl shadow-md">
                <FiTruck className="w-8 h-8 mx-auto text-maroon-600 mb-2" />
                <div className="text-sm font-semibold text-gray-900">Free Delivery</div>
                <div className="text-xs text-gray-600">2-3 days</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-md">
                <FiShield className="w-8 h-8 mx-auto text-green-600 mb-2" />
                <div className="text-sm font-semibold text-gray-900">Authentic</div>
                <div className="text-xs text-gray-600">Guaranteed</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-md">
                <FiPackage className="w-8 h-8 mx-auto text-gold-600 mb-2" />
                <div className="text-sm font-semibold text-gray-900">Easy Returns</div>
                <div className="text-xs text-gray-600">7 days</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Details Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 bg-white rounded-3xl shadow-xl p-8"
        >
          <div className="flex border-b border-gray-200 mb-8">
            {['description', 'specifications', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-4 font-semibold text-lg capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-maroon-600 border-b-4 border-maroon-600'
                    : 'text-gray-600 hover:text-maroon-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">About This Book</h3>
              <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>
              <h4 className="text-xl font-bold text-gray-900 mb-4">Key Features</h4>
              <ul className="space-y-3">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <FiCheck className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'specifications' && (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Technical Specifications</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between p-4 bg-gray-50 rounded-xl">
                    <span className="font-semibold text-gray-700">{key}:</span>
                    <span className="text-gray-900">{value}</span>
                  </div>
                ))}
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-semibold text-gray-700">ISBN:</span>
                  <span className="text-gray-900">{product.isbn}</span>
                </div>
                <div className="flex justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-semibold text-gray-700">Publisher:</span>
                  <span className="text-gray-900">{product.publisher}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h3>
              <div className="space-y-6">
                {[1, 2, 3].map((_, index) => (
                  <div key={index} className="border-b border-gray-200 pb-6">
                    <div className="flex items-center mb-3">
                      <img
                        src={`https://i.pravatar.cc/150?img=${index + 10}`}
                        alt="Reviewer"
                        className="w-12 h-12 rounded-full mr-4"
                      />
                      <div>
                        <div className="font-semibold text-gray-900">Student Name</div>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <FiStar key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-700">
                      Great textbook! Very helpful for my CS course. The examples are clear and easy to follow.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetailPage;

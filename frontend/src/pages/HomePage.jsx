import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { 
  FiShoppingBag, FiTrendingUp, FiAward, FiBook, 
  FiPackage, FiClock, FiStar, FiArrowRight,
  FiShield, FiTruck, FiHeart, FiZap
} from 'react-icons/fi';

const HomePage = () => {
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const categories = [
    {
      name: 'Textbooks',
      slug: 'textbooks',
      icon: <FiBook className="w-8 h-8" />,
      image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&h=600&fit=crop',
      count: '500+ Books',
      color: 'from-blue-500 to-gold-600'
    },
    {
      name: 'Stationery',
      slug: 'stationery',
      icon: <FiPackage className="w-8 h-8" />,
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&h=600&fit=crop',
      count: '200+ Items',
      color: 'from-purple-500 to-gold-600'
    },
    {
      name: 'Electronics',
      slug: 'electronics',
      icon: <FiZap className="w-8 h-8" />,
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=600&fit=crop',
      count: '150+ Products',
      color: 'from-orange-500 to-orange-600'
    },
    {
      name: 'Apparel',
      slug: 'apparel',
      icon: <FiShoppingBag className="w-8 h-8" />,
      image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&h=600&fit=crop',
      count: '300+ Items',
      color: 'from-pink-500 to-gold-500'
    }
  ];

  const features = [
    {
      icon: <FiTruck className="w-6 h-6" />,
      title: 'Fast Delivery',
      description: 'Get your items delivered within 24-48 hours',
      color: 'bg-blue-500'
    },
    {
      icon: <FiShield className="w-6 h-6" />,
      title: 'Secure Payment',
      description: 'Your transactions are safe and encrypted',
      color: 'bg-green-500'
    },
    {
      icon: <FiAward className="w-6 h-6" />,
      title: 'Quality Products',
      description: 'Original and authentic items guaranteed',
      color: 'bg-purple-500'
    },
    {
      icon: <FiHeart className="w-6 h-6" />,
      title: '24/7 Support',
      description: 'We are here to help you anytime',
      color: 'bg-red-500'
    }
  ];

  const featuredProducts = [
    {
      id: 1,
      name: 'Introduction to Computer Science',
      author: 'John Smith',
      price: 899.99,
      originalPrice: 1200.00,
      rating: 4.8,
      reviews: 234,
      image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=500&fit=crop',
      badge: 'Bestseller',
      badgeColor: 'bg-yellow-500'
    },
    {
      id: 2,
      name: 'Advanced Mathematics',
      author: 'Jane Doe',
      price: 749.99,
      originalPrice: 950.00,
      rating: 4.9,
      reviews: 189,
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=500&fit=crop',
      badge: 'New Arrival',
      badgeColor: 'bg-green-500'
    },
    {
      id: 3,
      name: 'Physics Fundamentals',
      author: 'Dr. Robert Brown',
      price: 699.99,
      originalPrice: 899.00,
      rating: 4.7,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=500&fit=crop',
      badge: 'Hot Deal',
      badgeColor: 'bg-red-500'
    },
    {
      id: 4,
      name: 'Chemistry Textbook',
      author: 'Emily Wilson',
      price: 599.99,
      originalPrice: 799.00,
      rating: 4.6,
      reviews: 203,
      image: 'https://images.unsplash.com/photo-1583468982228-19f19164aee2?w=400&h=500&fit=crop',
      badge: 'Popular',
      badgeColor: 'bg-blue-500'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Computer Science Student',
      image: 'https://i.pravatar.cc/150?img=1',
      rating: 5,
      comment: 'Amazing service! Got all my textbooks at great prices. The delivery was super fast!'
    },
    {
      name: 'Michael Chen',
      role: 'Engineering Major',
      image: 'https://i.pravatar.cc/150?img=2',
      rating: 5,
      comment: 'Best university bookstore ever. The rental option saved me so much money!'
    },
    {
      name: 'Emma Davis',
      role: 'Business Administration',
      image: 'https://i.pravatar.cc/150?img=3',
      rating: 5,
      comment: 'Love the user-friendly interface and the variety of products available.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50 to-yellow-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-maroon-600 via-maroon-700 to-gold-600 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl"></div>
          <div className="absolute top-20 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full mb-6"
              >
                <FiTrendingUp className="mr-2" />
                <span className="text-sm font-medium">Trusted by 10,000+ Students</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl lg:text-7xl font-extrabold mb-6 leading-tight"
              >
                Your Campus
                <span className="block text-yellow-300">Bookstore Hub</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-gray-100 mb-8 max-w-lg"
              >
                Discover textbooks, supplies, and everything you need for academic success. 
                Shop smart, save more!
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/products"
                  className="group px-8 py-4 bg-white text-maroon-600 rounded-xl font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
                >
                  <FiShoppingBag className="w-5 h-5" />
                  <span>Shop Now</span>
                  <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/rental"
                  className="px-8 py-4 bg-white/10 backdrop-blur-lg border-2 border-white/50 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300"
                >
                  Rent Textbooks
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-3 gap-6 mt-12"
              >
                <div>
                  <div className="text-3xl font-bold">500+</div>
                  <div className="text-sm text-gray-200">Textbooks</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">98%</div>
                  <div className="text-sm text-gray-200">Satisfaction</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">24/7</div>
                  <div className="text-sm text-gray-200">Support</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&h=700&fit=crop"
                  alt="Books"
                  className="rounded-3xl shadow-2xl"
                />
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path
              fill="#F9FAFB"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            />
          </svg>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Explore Our <span className="gradient-text">Categories</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need for your academic journey in one place
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
              >
                <Link to={`/products?category=${category.slug}`} className="block">
                  <div className="aspect-w-4 aspect-h-5">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="object-cover w-full h-64 transform group-hover:scale-110 transition-transform duration-500"
                  />
                  </div>
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60 group-hover:opacity-70 transition-opacity`}></div>
                  <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                    <div className="transform group-hover:-translate-y-2 transition-transform duration-300">
                      {category.icon}
                      <h3 className="text-2xl font-bold mt-2">{category.name}</h3>
                      <p className="text-sm opacity-90">{category.count}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Featured <span className="gradient-text">Textbooks</span>
            </h2>
            <p className="text-xl text-gray-600">Handpicked bestsellers for this semester</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 card-hover"
              >
                <div className={`absolute top-4 left-4 ${product.badgeColor} text-white px-3 py-1 rounded-full text-xs font-semibold z-10`}>
                  {product.badge}
                </div>

                <Link to={`/products/${product.slug || product.id}`}>
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="object-cover w-full h-64 transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </Link>

                <div className="p-6">
                  <Link to={`/products/${product.slug || product.id}`}>
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <FiStar
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                      <span className="ml-2 text-sm text-gray-600">({product.reviews})</span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-maroon-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">{product.author}</p>

                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-2xl font-bold text-maroon-600">
                          ₱{product.price}
                        </span>
                        <span className="ml-2 text-sm text-gray-400 line-through">
                          ₱{product.originalPrice}
                        </span>
                      </div>
                    </div>
                  </Link>

                  <button 
                    onClick={async (e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      try {
                        await addToCart({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
                          author: product.author
                        }, 1);
                      } catch (error) {
                        console.error('Failed to add to cart:', error);
                      }
                    }}
                    className="w-full py-3 bg-maroon-600 text-white rounded-xl font-semibold hover:bg-maroon-700 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 btn-shine"
                  >
                    <FiShoppingBag className="w-5 h-5" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/products?category=textbooks"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-maroon-600 text-white rounded-xl font-semibold hover:bg-maroon-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <span>View All Products</span>
              <FiArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-gradient-to-br from-orange-50 to-yellow-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Why Choose <span className="gradient-text">Unimart</span>
            </h2>
            <p className="text-xl text-gray-600">Your trusted campus shopping companion</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center text-white mb-6 transform hover:rotate-12 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              What Students <span className="gradient-text">Say</span>
            </h2>
            <p className="text-xl text-gray-600">Trusted by thousands of students nationwide</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.comment}"</p>
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-maroon-600 to-gold-600"></div>
        <div className="relative max-w-4xl mx-auto text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Ready to Start Shopping?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Join thousands of students who trust Unimart for their academic needs
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              {!isAuthenticated && (
                <Link
                  to="/register"
                  className="px-8 py-4 bg-white text-maroon-600 rounded-xl font-semibold hover:bg-gray-100 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  Create Account
                </Link>
              )}
              <Link
                to="/products"
                className="px-8 py-4 bg-white/10 backdrop-blur-lg border-2 border-white/50 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300"
              >
                Browse Products
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

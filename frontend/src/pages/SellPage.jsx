import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiBook, FiDollarSign, FiPackage, FiAward, FiTrendingUp, FiStar } from 'react-icons/fi';

const SellPage = () => {
  const [step, setStep] = useState(1);
  const [isbn, setIsbn] = useState('');

  const sellSteps = [
    {
      number: 1,
      title: 'Enter ISBN',
      description: 'Type in your book ISBN or scan the barcode',
      icon: FiBook
    },
    {
      number: 2,
      title: 'Get Instant Quote',
      description: 'See your book value immediately',
      icon: FiDollarSign
    },
    {
      number: 3,
      title: 'Ship for Free',
      description: 'Pack your books and ship with our prepaid label',
      icon: FiPackage
    },
    {
      number: 4,
      title: 'Get Paid Fast',
      description: 'Receive payment within 2-3 business days',
      icon: FiAward
    }
  ];

  const benefits = [
    {
      icon: FiDollarSign,
      title: 'Best Prices Guaranteed',
      description: 'We offer the highest buyback prices - beat any competitor by 5%',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: FiPackage,
      title: 'Free Shipping',
      description: 'We provide prepaid shipping labels - no cost to you',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: FiAward,
      title: 'Fast Payment',
      description: 'Get paid within 2-3 days via GCash, bank transfer, or store credit',
      color: 'from-purple-500 to-gold-500'
    },
    {
      icon: FiTrendingUp,
      title: 'Easy Process',
      description: 'Simple 4-step process - sell your books in minutes',
      color: 'from-orange-500 to-red-600'
    }
  ];

  const acceptedConditions = [
    {
      condition: 'Like New',
      description: 'Minimal wear, no marks or highlights',
      percentage: '90-100%',
      color: 'bg-green-500'
    },
    {
      condition: 'Very Good',
      description: 'Light wear, minimal highlighting',
      percentage: '70-89%',
      color: 'bg-blue-500'
    },
    {
      condition: 'Good',
      description: 'Moderate wear, some highlighting',
      percentage: '50-69%',
      color: 'bg-yellow-500'
    },
    {
      condition: 'Acceptable',
      description: 'Heavy wear but fully readable',
      percentage: '30-49%',
      color: 'bg-orange-500'
    }
  ];

  const topBooks = [
    {
      title: 'Introduction to Computer Science',
      author: 'John Smith',
      isbn: '978-0-123456-78-9',
      price: 850,
      demand: 'High',
      image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=300&h=400&fit=crop'
    },
    {
      title: 'Calculus: Early Transcendentals',
      author: 'James Stewart',
      isbn: '978-1-285-74155-0',
      price: 920,
      demand: 'High',
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=300&h=400&fit=crop'
    },
    {
      title: 'Principles of Economics',
      author: 'N. Gregory Mankiw',
      isbn: '978-1-305-58512-6',
      price: 780,
      demand: 'Medium',
      image: 'https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?w=300&h=400&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-maroon-600 via-maroon-700 to-gold-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-block px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full mb-6"
              >
                <span className="text-sm font-semibold">Turn Your Books Into Cash</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-5xl lg:text-6xl font-bold mb-6"
              >
                Sell Your Textbooks
                <span className="block text-yellow-300">Get Paid Fast!</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-xl text-gray-100 mb-8"
              >
                Get instant quotes for your used textbooks. Free shipping, fast payment, and the best prices guaranteed.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-2xl shadow-2xl p-8"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Get Your Quote Now</h3>
                <div className="flex gap-4">
                  <input
                    type="text"
                    value={isbn}
                    onChange={(e) => setIsbn(e.target.value)}
                    placeholder="Enter ISBN (e.g., 978-0-123456-78-9)"
                    className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl text-gray-900 focus:border-blue-500 focus:outline-none"
                  />
                  <button className="px-8 py-3 bg-maroon-600 text-white rounded-xl font-semibold hover:bg-maroon-700 shadow-lg hover:shadow-xl transition-all duration-300">
                    Get Quote
                  </button>
                </div>
                <p className="text-sm text-gray-600 mt-3">Or scan your book's barcode to get started</p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="hidden lg:block"
            >
              <img
                src="https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&h=700&fit=crop"
                alt="Textbooks"
                className="rounded-3xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How Selling Works</h2>
            <p className="text-xl text-gray-600">Simple, fast, and hassle-free</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sellSteps.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 text-2xl font-bold">
                    {item.number}
                  </div>
                  <item.icon className="w-12 h-12 text-maroon-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                {index < sellSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-4xl text-gray-300">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Sell to Unimart?</h2>
            <p className="text-xl text-gray-600">The smart way to sell your textbooks</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-2xl flex items-center justify-center text-white mb-6`}>
                  <benefit.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Book Condition Guide */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Book Condition Guide</h2>
            <p className="text-xl text-gray-600">Understanding how condition affects your quote</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {acceptedConditions.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className={`${item.color} text-white p-6 text-center`}>
                  <div className="text-3xl font-bold mb-2">{item.percentage}</div>
                  <div className="text-sm">of list price</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.condition}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Buyback Books */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Top <span className="gradient-text">Buyback</span> Books
            </h2>
            <p className="text-xl text-gray-600">High-demand textbooks we're currently buying</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {topBooks.map((book, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="relative">
                  <img src={book.image} alt={book.title} className="w-full h-64 object-cover" />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-red-500 text-white rounded-full text-sm font-bold">
                    {book.demand} Demand
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 mb-1 line-clamp-2">{book.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{book.author}</p>
                  <p className="text-xs text-gray-500 mb-4">ISBN: {book.isbn}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-600">We pay up to:</span>
                    <span className="text-3xl font-bold text-green-600">₱{book.price}</span>
                  </div>
                  <button className="w-full py-3 bg-maroon-600 text-white rounded-xl font-semibold hover:bg-maroon-700 transition-all duration-300">
                    Sell This Book
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Common Questions</h2>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                q: 'What books do you buy?',
                a: 'We buy most college textbooks, reference books, and study guides. International editions and instructor copies are also accepted.'
              },
              {
                q: 'How do I get paid?',
                a: 'Choose from GCash, bank transfer, or store credit (20% bonus). Payment is processed within 2-3 business days after we receive your books.'
              },
              {
                q: 'What if my book is not accepted?',
                a: 'We will email you if any books are rejected. You can choose to have them shipped back to you or donated to charity (both at no cost).'
              },
              {
                q: 'Is there a minimum number of books?',
                a: 'No minimum! You can sell just one book or dozens. However, orders over 5 books get priority processing.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-maroon-600 to-gold-600"></div>
        <div className="relative max-w-4xl mx-auto text-center text-white px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Sell Your Books?</h2>
            <p className="text-xl mb-8 text-gray-100">
              Get your instant quote and turn your textbooks into cash today
            </p>
            <button className="px-8 py-4 bg-white text-maroon-600 rounded-xl font-semibold hover:bg-gray-100 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              Get Instant Quote
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SellPage;

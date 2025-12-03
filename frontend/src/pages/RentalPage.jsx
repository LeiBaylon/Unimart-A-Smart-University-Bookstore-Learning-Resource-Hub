import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiBook, FiClock, FiCalendar, FiDollarSign, FiCheck, FiInfo } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const RentalPage = () => {
  const [selectedPlan, setSelectedPlan] = useState('semester');
  const { addToCart } = useCart();

  const rentalPlans = [
    {
      id: 'semester',
      name: 'Semester Rental',
      duration: '4 Months',
      discount: '60%',
      price: 'from ₱299',
      popular: true,
      features: [
        'Perfect for one semester',
        'Free shipping both ways',
        'Extend anytime',
        'Buy option available',
        'Highlight and annotate'
      ]
    },
    {
      id: 'year',
      name: 'Academic Year',
      duration: '8 Months',
      discount: '75%',
      price: 'from ₱499',
      popular: false,
      features: [
        'Full academic year coverage',
        'Best value for money',
        'Free shipping both ways',
        'Priority support',
        'Flexible return dates'
      ]
    },
    {
      id: 'monthly',
      name: 'Monthly Rental',
      duration: 'Per Month',
      discount: '40%',
      price: 'from ₱149',
      popular: false,
      features: [
        'Month-to-month flexibility',
        'Cancel anytime',
        'Free shipping',
        'Perfect for short courses',
        'No long-term commitment'
      ]
    }
  ];

  const featuredRentals = [
    {
      id: 1,
      title: 'Introduction to Psychology',
      author: 'James Kalat',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=500&fit=crop',
      buyPrice: 1299,
      semesterPrice: 389,
      yearPrice: 649,
      rating: 4.7,
      reviews: 156
    },
    {
      id: 2,
      title: 'Calculus: Early Transcendentals',
      author: 'James Stewart',
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=500&fit=crop',
      buyPrice: 1499,
      semesterPrice: 449,
      yearPrice: 749,
      rating: 4.8,
      reviews: 203
    },
    {
      id: 3,
      title: 'Biology: Concepts and Connections',
      author: 'Campbell et al.',
      image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=500&fit=crop',
      buyPrice: 1399,
      semesterPrice: 419,
      yearPrice: 699,
      rating: 4.6,
      reviews: 178
    },
    {
      id: 4,
      title: 'Principles of Economics',
      author: 'N. Gregory Mankiw',
      image: 'https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?w=400&h=500&fit=crop',
      buyPrice: 1599,
      semesterPrice: 479,
      yearPrice: 799,
      rating: 4.9,
      reviews: 234
    }
  ];

  const howItWorks = [
    {
      step: 1,
      title: 'Choose Your Books',
      description: 'Browse our catalog and select the textbooks you need for your courses',
      icon: FiBook
    },
    {
      step: 2,
      title: 'Select Rental Period',
      description: 'Pick a rental duration that matches your semester or academic year',
      icon: FiClock
    },
    {
      step: 3,
      title: 'Get Your Books',
      description: 'Free shipping! Your textbooks arrive within 2-3 business days',
      icon: FiCalendar
    },
    {
      step: 4,
      title: 'Return When Done',
      description: 'Send books back with our prepaid return label - shipping is on us!',
      icon: FiDollarSign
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

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full mb-6"
          >
            <span className="text-sm font-semibold">Save up to 75% on Textbooks</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-6xl font-bold mb-6"
          >
            Rent Textbooks,
            <span className="block text-yellow-300">Save Money!</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-100 max-w-3xl mx-auto mb-8"
          >
            Why buy when you can rent? Get the textbooks you need for a fraction of the cost with flexible rental plans
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <a
              href="#rental-plans"
              className="px-8 py-4 bg-white text-maroon-600 rounded-xl font-semibold hover:bg-gray-100 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              View Rental Plans
            </a>
            <a
              href="#featured-rentals"
              className="px-8 py-4 bg-white/10 backdrop-blur-lg border-2 border-white/50 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300"
            >
              Browse Textbooks
            </a>
          </motion.div>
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How Renting Works</h2>
            <p className="text-xl text-gray-600">Simple, affordable, and hassle-free</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-maroon-500 to-gold-500 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 text-2xl font-bold">
                    {item.step}
                  </div>
                  <item.icon className="w-12 h-12 text-maroon-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-4xl text-gray-300">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rental Plans */}
      <section id="rental-plans" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Rental Plan</h2>
            <p className="text-xl text-gray-600">Flexible options to fit your academic schedule</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {rentalPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 ${
                  plan.popular ? 'ring-4 ring-maroon-500 transform scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 py-2 bg-maroon-600 text-white rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="text-gray-600 mb-4">{plan.duration}</div>
                  <div className="text-5xl font-bold text-maroon-600 mb-2">{plan.price}</div>
                  <div className="inline-block px-4 py-1 bg-maroon-100 text-maroon-700 rounded-full text-sm font-semibold">
                    Save {plan.discount} vs buying
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <FiCheck className="w-5 h-5 text-maroon-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 ${
                    selectedPlan === plan.id
                      ? 'bg-maroon-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {selectedPlan === plan.id ? 'Selected' : 'Select Plan'}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rentals */}
      <section id="featured-rentals" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Popular <span className="gradient-text">Rental Textbooks</span>
            </h2>
            <p className="text-xl text-gray-600">Top choices for this semester</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredRentals.map((book, index) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-maroon-600 text-white rounded-full text-xs font-bold">
                    Available
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-bold text-gray-900 mb-1 line-clamp-2">{book.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{book.author}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Semester:</span>
                      <span className="font-bold text-maroon-600">₱{book.semesterPrice}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Academic Year:</span>
                      <span className="font-bold text-maroon-600">₱{book.yearPrice}</span>
                    </div>
                    <div className="pt-2 border-t flex justify-between text-xs">
                      <span className="text-gray-500">Buy Price:</span>
                      <span className="text-gray-400 line-through">₱{book.buyPrice}</span>
                    </div>
                  </div>

                  <button
                    onClick={async () => {
                      try {
                        const price = selectedPlan === 'year' ? book.yearPrice : book.semesterPrice;
                        await addToCart({
                          id: `rental-${book.id}-${selectedPlan}`,
                          name: `${book.title} (${selectedPlan === 'year' ? 'Academic Year' : 'Semester'} Rental)`,
                          price,
                          image: book.image,
                          author: book.author,
                          rental: true,
                          rentalPlan: selectedPlan
                        }, 1, true);
                      } catch (err) {
                        toast.error('Unable to add rental to cart');
                      }
                    }}
                    className="w-full py-3 bg-maroon-600 text-white rounded-xl font-semibold hover:bg-maroon-700 transition-all duration-300"
                  >
                    Rent Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Rent with Unimart?</h2>
            <p className="text-xl text-gray-600">Save money and enjoy peace of mind</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: FiDollarSign,
                title: 'Save 60-75%',
                description: 'Pay a fraction of the buying price and keep more money in your pocket'
              },
              {
                icon: FiCalendar,
                title: 'Flexible Returns',
                description: 'Return books when your semester ends with our prepaid shipping label'
              },
              {
                icon: FiBook,
                title: 'Buy Option',
                description: "Love the book? You can purchase it at any time during your rental"
              },
              {
                icon: FiCheck,
                title: 'Free Shipping',
                description: 'We cover shipping costs both ways - to you and back to us'
              },
              {
                icon: FiInfo,
                title: 'Highlight & Annotate',
                description: 'Mark up your rental books just like you would your own textbooks'
              },
              {
                icon: FiClock,
                title: 'Extend Anytime',
                description: 'Need more time? Extend your rental period with just a few clicks'
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300"
              >
                <benefit.icon className="w-12 h-12 text-maroon-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                q: 'What happens if I damage the book?',
                a: 'Minor wear and tear is expected. Highlighting and notes are allowed. For significant damage, a fee may apply based on the condition.'
              },
              {
                q: 'Can I extend my rental period?',
                a: 'Yes! You can extend your rental at any time through your account dashboard. Just pay for the additional time needed.'
              },
              {
                q: 'What if I want to keep the book?',
                a: 'You can purchase the book at any time during your rental. The rental fee you already paid will be deducted from the purchase price.'
              },
              {
                q: 'How do I return my rental books?',
                a: 'We provide a prepaid return shipping label via email before your rental ends. Just pack the books and drop them at any courier location.'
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
            <h2 className="text-4xl font-bold mb-6">Ready to Start Saving?</h2>
            <p className="text-xl mb-8 text-gray-100">
              Join thousands of students who are renting instead of buying
            </p>
            <a
              href="#featured-rentals"
              className="inline-block px-8 py-4 bg-white text-maroon-600 rounded-xl font-semibold hover:bg-gray-100 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              Browse Rental Textbooks
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default RentalPage;

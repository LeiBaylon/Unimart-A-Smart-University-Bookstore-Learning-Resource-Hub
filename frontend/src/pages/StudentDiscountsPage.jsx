import React from 'react';
import { motion } from 'framer-motion';
import { FiBook, FiUsers, FiTrendingUp, FiGift, FiPercent, FiClock } from 'react-icons/fi';

const StudentDiscountsPage = () => {
  const discountPrograms = [
    {
      title: 'Student ID Discount',
      discount: '15% OFF',
      description: 'Show your valid student ID at checkout',
      icon: FiBook,
      color: 'from-blue-500 to-cyan-500',
      requirements: ['Valid university ID', 'All textbooks & supplies', 'In-store & online']
    },
    {
      title: 'Bulk Purchase Discount',
      discount: 'Up to 25% OFF',
      description: 'Buy 3 or more textbooks and save',
      icon: FiTrendingUp,
      color: 'from-purple-500 to-pink-500',
      requirements: ['3+ textbooks = 20% off', '5+ textbooks = 25% off', 'Stackable with other offers']
    },
    {
      title: 'Loyalty Rewards',
      discount: '₱500 Welcome Bonus',
      description: 'Earn points with every purchase',
      icon: FiGift,
      color: 'from-green-500 to-emerald-500',
      requirements: ['₱1 = 1 point', '100 points = ₱10 discount', 'Birthday month 2x points']
    },
    {
      title: 'Early Bird Special',
      discount: '20% OFF',
      description: 'Pre-order next semester textbooks',
      icon: FiClock,
      color: 'from-orange-500 to-red-500',
      requirements: ['Order 1 month early', 'All required textbooks', 'Limited quantities']
    }
  ];

  const membershipTiers = [
    {
      name: 'Bronze',
      requirement: '₱0 - ₱5,000 spent',
      benefits: ['5% discount on all purchases', '1x points on purchases', 'Birthday discount', 'Free shipping on ₱500+'],
      color: 'from-orange-400 to-orange-600'
    },
    {
      name: 'Silver',
      requirement: '₱5,000 - ₱10,000 spent',
      benefits: ['10% discount on all purchases', '1.5x points on purchases', 'Priority customer support', 'Free shipping on ₱300+', 'Exclusive sales access'],
      color: 'from-gray-400 to-gray-600',
      popular: true
    },
    {
      name: 'Gold',
      requirement: '₱10,000+ spent',
      benefits: ['15% discount on all purchases', '2x points on purchases', 'VIP customer support', 'Free shipping on all orders', 'First access to rentals', 'Semester preview events'],
      color: 'from-yellow-400 to-yellow-600'
    }
  ];

  const seasonalDeals = [
    {
      title: 'Back to School Sale',
      period: 'June - July',
      discount: 'Up to 40% OFF',
      items: 'All textbooks, stationery, and bags'
    },
    {
      title: 'Midterm Madness',
      period: 'October - November',
      discount: '25% OFF',
      items: 'Study guides and reference books'
    },
    {
      title: 'Finals Week Deals',
      period: 'December & April',
      discount: '30% OFF',
      items: 'Energy drinks, snacks, and supplies'
    },
    {
      title: 'Summer Clearance',
      period: 'March - May',
      discount: 'Up to 50% OFF',
      items: 'End-of-semester clearance sale'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-r from-maroon-600 via-gold-700 to-gold-500 text-white py-20 overflow-hidden">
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
            <FiPercent className="inline mr-2" />
            <span className="text-sm font-semibold">Exclusive Student Savings</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-6xl font-bold mb-6"
          >
            Student Discounts &
            <span className="block text-yellow-300">Rewards Program</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-100 max-w-3xl mx-auto mb-8"
          >
            Save more on textbooks and supplies with our exclusive student discounts, loyalty rewards, and seasonal promotions
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <a
              href="/register"
              className="px-8 py-4 bg-white text-maroon-600 rounded-xl font-semibold hover:bg-gray-100 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              Join Rewards Program
            </a>
            <a
              href="/products"
              className="px-8 py-4 bg-white/10 backdrop-blur-lg border-2 border-white/50 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300"
            >
              Shop with Discounts
            </a>
          </motion.div>
        </div>
      </section>

      {/* Discount Programs */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Available Discount Programs</h2>
            <p className="text-xl text-gray-600">Multiple ways to save on your purchases</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {discountPrograms.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className={`bg-gradient-to-br ${program.color} p-6 text-white`}>
                  <program.icon className="w-12 h-12 mb-4" />
                  <div className="text-3xl font-bold mb-2">{program.discount}</div>
                  <h3 className="text-xl font-bold">{program.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-gray-700 mb-4">{program.description}</p>
                  <ul className="space-y-2">
                    {program.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-600">
                        <FiBook className="w-4 h-4 text-maroon-600 mr-2 flex-shrink-0 mt-0.5" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Tiers */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Loyalty <span className="gradient-text">Membership Tiers</span>
            </h2>
            <p className="text-xl text-gray-600">Unlock more benefits as you shop</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {membershipTiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 ${
                  tier.popular ? 'ring-4 ring-purple-500 transform scale-105' : ''
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 py-2 bg-purple-500 text-white rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}

                <div className={`w-20 h-20 bg-gradient-to-br ${tier.color} rounded-2xl flex items-center justify-center text-white text-2xl font-bold mb-6 mx-auto`}>
                  <FiUsers />
                </div>

                <h3 className="text-3xl font-bold text-gray-900 text-center mb-2">{tier.name}</h3>
                <p className="text-gray-600 text-center mb-6">{tier.requirement}</p>

                <ul className="space-y-3">
                  {tier.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start">
                      <FiBook className="w-5 h-5 text-maroon-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Deals */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Seasonal Sales & Promotions</h2>
            <p className="text-xl text-gray-600">Don't miss these special events throughout the year</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {seasonalDeals.map((deal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="text-center mb-4">
                  <div className="text-4xl font-bold text-maroon-600 mb-2">{deal.discount}</div>
                  <h3 className="text-xl font-bold text-gray-900">{deal.title}</h3>
                  <p className="text-sm text-gray-600">{deal.period}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-700 text-center">{deal.items}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Maximize Savings */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Tips to Maximize Your Savings</h2>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                tip: 'Stack Your Discounts',
                description: 'Combine your student ID discount with bulk purchase and loyalty points for maximum savings. Some promotions can be stacked!'
              },
              {
                tip: 'Shop During Sale Periods',
                description: 'Time your purchases during Back to School or Finals Week sales to get the best deals on textbooks and supplies.'
              },
              {
                tip: 'Consider Renting',
                description: 'For books you only need for one semester, renting can save you 60-75% compared to buying new.'
              },
              {
                tip: 'Sell Back Your Books',
                description: 'Turn your used textbooks into cash or store credit at the end of the semester to offset next term\'s costs.'
              },
              {
                tip: 'Join Email List',
                description: 'Get exclusive discount codes and early access to sales by subscribing to our student newsletter.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all"
              >
                <h3 className="text-xl font-bold text-maroon-600 mb-2">{item.tip}</h3>
                <p className="text-gray-700">{item.description}</p>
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
            <h2 className="text-4xl font-bold mb-6">Start Saving Today!</h2>
            <p className="text-xl mb-8 text-gray-100">
              Join thousands of students already saving with Unimart rewards
            </p>
            <a
              href="/register"
              className="inline-block px-8 py-4 bg-white text-maroon-600 rounded-xl font-semibold hover:bg-gray-100 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              Sign Up for Rewards
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default StudentDiscountsPage;

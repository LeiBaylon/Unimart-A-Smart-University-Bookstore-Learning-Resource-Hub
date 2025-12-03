import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiTarget, FiHeart, FiAward, FiUsers, FiTrendingUp,
  FiShield, FiZap, FiStar
} from 'react-icons/fi';

const AboutPage = () => {
  const { user, isAuthenticated } = useAuth();
  const values = [
    {
      icon: FiTarget,
      title: 'Our Mission',
      description: 'To provide affordable, quality educational resources to every student, making learning accessible and enjoyable.',
      color: 'from-maroon-500 to-gold-600'
    },
    {
      icon: FiHeart,
      title: 'Student First',
      description: 'Every decision we make prioritizes student needs, from pricing to customer service excellence.',
      color: 'from-maroon-600 to-gold-500'
    },
    {
      icon: FiAward,
      title: 'Quality Assured',
      description: 'We guarantee authentic textbooks and materials from trusted publishers and suppliers.',
      color: 'from-maroon-700 to-gold-600'
    },
    {
      icon: FiShield,
      title: 'Trust & Security',
      description: 'Your data and transactions are protected with industry-leading security measures.',
      color: 'from-maroon-800 to-gold-700'
    }
  ];

  const stats = [
    { value: '10,000+', label: 'Happy Students', icon: FiUsers },
    { value: '5,000+', label: 'Textbooks', icon: FiTrendingUp },
    { value: '98%', label: 'Satisfaction Rate', icon: FiStar },
    { value: '24/7', label: 'Support', icon: FiZap }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: 'https://i.pravatar.cc/300?img=1',
      bio: 'Former university student passionate about making education accessible.'
    },
    {
      name: 'Michael Chen',
      role: 'Head of Operations',
      image: 'https://i.pravatar.cc/300?img=2',
      bio: 'Expert in logistics with 10+ years in retail management.'
    },
    {
      name: 'Emma Davis',
      role: 'Customer Success Lead',
      image: 'https://i.pravatar.cc/300?img=3',
      bio: 'Dedicated to ensuring every student has a great experience.'
    },
    {
      name: 'James Wilson',
      role: 'Tech Director',
      image: 'https://i.pravatar.cc/300?img=4',
      bio: 'Building innovative solutions for modern education.'
    }
  ];

  const timeline = [
    { year: '2020', title: 'Founded', description: 'Unimart was born from a student\'s vision' },
    { year: '2021', title: 'First Store', description: 'Opened our first physical location' },
    { year: '2022', title: 'Online Launch', description: 'Launched e-commerce platform' },
    { year: '2023', title: '10K Students', description: 'Reached 10,000 happy customers' },
    { year: '2024', title: 'Expansion', description: 'Expanded to 5 universities nationwide' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50 to-yellow-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-maroon-600 via-maroon-700 to-gold-600 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-bold mb-6"
          >
            About Unimart
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-gray-100 max-w-3xl mx-auto"
          >
            Empowering students through accessible education resources since 2020
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 -mt-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transition-all duration-300"
              >
                <stat.icon className="w-12 h-12 mx-auto text-maroon-600 mb-4" />
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Unimart began in 2020 when a group of university students noticed how expensive and inaccessible educational materials had become. We believed that every student deserves access to quality textbooks without breaking the bank.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                What started as a small book-sharing initiative among friends quickly grew into a full-fledged university bookstore serving thousands of students. Today, we're proud to be the trusted source for academic resources across multiple universities.
              </p>
              <Link
                to="/products"
                className="inline-flex items-center px-8 py-4 bg-maroon-600 text-white rounded-xl font-semibold hover:bg-maroon-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Shop Now
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop"
                alt="Students studying"
                className="rounded-3xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300">
                  <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                    <value.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">Key milestones in our growth</p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-indigo-200"></div>
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className="w-5/12"></div>
                  <div className="w-2/12 flex justify-center">
                    <div className="w-8 h-8 bg-maroon-600 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  <div className="w-5/12">
                    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all">
                      <div className="text-3xl font-bold text-maroon-600 mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">The people behind Unimart</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-maroon-600 font-semibold mb-3">{member.role}</p>
                    <p className="text-gray-600 text-sm">{member.bio}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-maroon-600 to-gold-600"></div>
        <div className="relative max-w-4xl mx-auto text-center text-white px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Join Our Community</h2>
            <p className="text-xl mb-8 text-gray-100">
              Become part of thousands of students saving money on textbooks
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              {!(isAuthenticated || user) && (
                <Link
                  to="/register"
                  className="px-8 py-4 bg-white text-maroon-600 rounded-xl font-semibold hover:bg-gray-100 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  Create Account
                </Link>
              )}
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/10 backdrop-blur-lg border-2 border-white/50 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;

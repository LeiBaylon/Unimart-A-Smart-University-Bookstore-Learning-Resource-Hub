/**
 * Products Page
 * Product listing with filters
 */

import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiFilter, FiGrid, FiList, FiShoppingCart, FiStar } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const { addToCart } = useCart();

  // Update category when URL parameter changes
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
    const searchParam = searchParams.get('search');
    if (searchParam) {
      setSearchQuery(searchParam);
    }
  }, [searchParams]);

  // Comprehensive product catalog
  const allProducts = [
    // Textbooks - Computer Science
    { id: 1, name: 'Introduction to Algorithms', category: 'textbooks', department: 'Computer Science', price: 2499, rating: 4.8, reviews: 342, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', stock: 25, author: 'Cormen et al.', isbn: '978-0262033848' },
    { id: 2, name: 'Clean Code', category: 'textbooks', department: 'Computer Science', price: 1899, rating: 4.9, reviews: 521, image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', stock: 18, author: 'Robert C. Martin', isbn: '978-0132350884' },
    { id: 3, name: 'Design Patterns', category: 'textbooks', department: 'Computer Science', price: 2199, rating: 4.7, reviews: 287, image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400', stock: 12, author: 'Gang of Four', isbn: '978-0201633610' },
    { id: 4, name: 'Data Structures and Algorithms in Python', category: 'textbooks', department: 'Computer Science', price: 1999, rating: 4.6, reviews: 198, image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400', stock: 30, author: 'Goodrich et al.', isbn: '978-1118290279' },
    
    // Textbooks - Engineering
    { id: 5, name: 'Fundamentals of Electric Circuits', category: 'textbooks', department: 'Engineering', price: 3299, rating: 4.5, reviews: 156, image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400', stock: 15, author: 'Alexander & Sadiku', isbn: '978-0078028229' },
    { id: 6, name: 'Engineering Mechanics: Statics', category: 'textbooks', department: 'Engineering', price: 2899, rating: 4.7, reviews: 223, image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400', stock: 20, author: 'Hibbeler', isbn: '978-0134814971' },
    { id: 7, name: 'Thermodynamics: An Engineering Approach', category: 'textbooks', department: 'Engineering', price: 3499, rating: 4.6, reviews: 189, image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400', stock: 10, author: 'Cengel & Boles', isbn: '978-0073398174' },
    
    // Textbooks - Business
    { id: 8, name: 'Principles of Corporate Finance', category: 'textbooks', department: 'Business', price: 2999, rating: 4.8, reviews: 412, image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400', stock: 22, author: 'Brealey, Myers & Allen', isbn: '978-1260013900' },
    { id: 9, name: 'Marketing Management', category: 'textbooks', department: 'Business', price: 2599, rating: 4.7, reviews: 378, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400', stock: 18, author: 'Kotler & Keller', isbn: '978-0134236933' },
    { id: 10, name: 'Financial Accounting', category: 'textbooks', department: 'Business', price: 2499, rating: 4.6, reviews: 298, image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=400', stock: 25, author: 'Warren et al.', isbn: '978-1337902663' },
    
    // Textbooks - Science
    { id: 11, name: 'Chemistry: The Central Science', category: 'textbooks', department: 'Science', price: 3499, rating: 4.8, reviews: 445, image: 'https://images.unsplash.com/photo-1532634922-8fe0b757fb13?w=400', stock: 28, author: 'Brown et al.', isbn: '978-0134414232' },
    { id: 12, name: 'Physics for Scientists and Engineers', category: 'textbooks', department: 'Science', price: 3799, rating: 4.9, reviews: 567, image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400', stock: 15, author: 'Serway & Jewett', isbn: '978-1337553278' },
    { id: 13, name: 'Biology', category: 'textbooks', department: 'Science', price: 3299, rating: 4.7, reviews: 389, image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=400', stock: 20, author: 'Campbell et al.', isbn: '978-0134093413' },
    { id: 14, name: 'Organic Chemistry', category: 'textbooks', department: 'Science', price: 3599, rating: 4.5, reviews: 234, image: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=400', stock: 12, author: 'Wade', isbn: '978-0321768414' },
    
    // Stationery
    { id: 15, name: 'Pilot G2 Pens (12-pack)', category: 'stationery', price: 299, rating: 4.9, reviews: 1234, image: 'https://images.unsplash.com/photo-1586158291800-2665f07bba79?w=400', stock: 150 },
    { id: 16, name: 'Moleskine Notebook Classic', category: 'stationery', price: 599, rating: 4.8, reviews: 892, image: 'https://images.unsplash.com/photo-1531346378337-bd18c2f1643e?w=400', stock: 85 },
    { id: 17, name: 'Sharpie Highlighters (6-pack)', category: 'stationery', price: 249, rating: 4.7, reviews: 567, image: 'https://images.unsplash.com/photo-1615235644091-55dec3e95128?w=400', stock: 120 },
    { id: 18, name: 'Staedtler Pencil Set', category: 'stationery', price: 349, rating: 4.8, reviews: 445, image: 'https://images.unsplash.com/photo-1599256621730-3b8c162c45db?w=400', stock: 95 },
    { id: 19, name: 'Post-it Notes Value Pack', category: 'stationery', price: 399, rating: 4.6, reviews: 723, image: 'https://images.unsplash.com/photo-1587616211892-5e586c4a1e2f?w=400', stock: 200 },
    { id: 20, name: 'Oxford Index Cards (500ct)', category: 'stationery', price: 199, rating: 4.5, reviews: 334, image: 'https://images.unsplash.com/photo-1614856467887-c7c19128c9f8?w=400', stock: 180 },
    { id: 21, name: 'Five Star Binder 3-inch', category: 'stationery', price: 799, rating: 4.7, reviews: 456, image: 'https://images.unsplash.com/photo-1606401189936-9b03e7ced315?w=400', stock: 65 },
    { id: 22, name: 'Scotch Tape Dispenser', category: 'stationery', price: 149, rating: 4.6, reviews: 289, image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400', stock: 140 },
    { id: 23, name: 'Colored Markers Set (24ct)', category: 'stationery', price: 449, rating: 4.8, reviews: 612, image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400', stock: 88 },
    { id: 24, name: 'Graph Paper Notebook', category: 'stationery', price: 299, rating: 4.5, reviews: 267, image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400', stock: 110 },
    { id: 25, name: 'Whiteboard Markers (8-pack)', category: 'stationery', price: 349, rating: 4.7, reviews: 523, image: 'https://images.unsplash.com/photo-1596008194705-2091cd6764d4?w=400', stock: 95 },
    { id: 26, name: 'Ruler and Compass Set', category: 'stationery', price: 249, rating: 4.6, reviews: 198, image: 'https://images.unsplash.com/photo-1635776063043-ab23b4c226f7?w=400', stock: 75 },
    
    // Electronics
    { id: 27, name: 'HP Laptop 15.6" Intel i5', category: 'electronics', price: 32999, rating: 4.5, reviews: 234, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400', stock: 12 },
    { id: 28, name: 'Apple iPad 10.2" (9th Gen)', category: 'electronics', price: 18999, rating: 4.8, reviews: 567, image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400', stock: 8 },
    { id: 29, name: 'Logitech Wireless Mouse', category: 'electronics', price: 899, rating: 4.7, reviews: 892, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', stock: 45 },
    { id: 30, name: 'Mechanical Keyboard RGB', category: 'electronics', price: 2499, rating: 4.6, reviews: 445, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', stock: 28 },
    { id: 31, name: 'USB-C Hub 7-in-1', category: 'electronics', price: 1299, rating: 4.5, reviews: 334, image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400', stock: 35 },
    { id: 32, name: 'Noise Cancelling Headphones', category: 'electronics', price: 3999, rating: 4.8, reviews: 678, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', stock: 22 },
    { id: 33, name: 'Webcam 1080p HD', category: 'electronics', price: 1899, rating: 4.6, reviews: 412, image: 'https://images.unsplash.com/photo-1589739900243-c242e8e1b39c?w=400', stock: 30 },
    { id: 34, name: 'Portable SSD 1TB', category: 'electronics', price: 4999, rating: 4.9, reviews: 523, image: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=400', stock: 18 },
    { id: 35, name: 'USB Flash Drive 64GB', category: 'electronics', price: 599, rating: 4.5, reviews: 789, image: 'https://images.unsplash.com/photo-1559372509-a8c1a8b909c3?w=400', stock: 125 },
    { id: 36, name: 'Laptop Stand Aluminum', category: 'electronics', price: 1499, rating: 4.7, reviews: 356, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400', stock: 42 },
    { id: 37, name: 'Power Bank 20000mAh', category: 'electronics', price: 1799, rating: 4.6, reviews: 623, image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400', stock: 55 },
    { id: 38, name: 'Blue Light Glasses', category: 'electronics', price: 899, rating: 4.4, reviews: 267, image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400', stock: 68 },
    
    // Apparel
    { id: 39, name: 'University Logo T-Shirt', category: 'apparel', price: 599, rating: 4.6, reviews: 445, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', stock: 120 },
    { id: 40, name: 'University Hoodie', category: 'apparel', price: 1299, rating: 4.8, reviews: 678, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400', stock: 85 },
    { id: 41, name: 'University Cap', category: 'apparel', price: 399, rating: 4.5, reviews: 234, image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400', stock: 95 },
    { id: 42, name: 'Backpack 30L Canvas', category: 'apparel', price: 1499, rating: 4.7, reviews: 523, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', stock: 45 },
    { id: 43, name: 'Messenger Bag Laptop', category: 'apparel', price: 1799, rating: 4.6, reviews: 356, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400', stock: 32 },
    { id: 44, name: 'Water Bottle 32oz', category: 'apparel', price: 499, rating: 4.5, reviews: 612, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', stock: 150 },
    { id: 45, name: 'University Polo Shirt', category: 'apparel', price: 799, rating: 4.6, reviews: 289, image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400', stock: 78 },
    { id: 46, name: 'Gym Shorts', category: 'apparel', price: 549, rating: 4.4, reviews: 198, image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400', stock: 92 },
    { id: 47, name: 'Tote Bag Canvas', category: 'apparel', price: 399, rating: 4.5, reviews: 445, image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400', stock: 110 },
    { id: 48, name: 'Lanyard with ID Holder', category: 'apparel', price: 149, rating: 4.3, reviews: 723, image: 'https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?w=400', stock: 200 },
    
    // Lab Supplies
    { id: 49, name: 'Lab Coat White', category: 'lab-supplies', price: 899, rating: 4.6, reviews: 234, image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=400', stock: 45 },
    { id: 50, name: 'Safety Goggles', category: 'lab-supplies', price: 299, rating: 4.7, reviews: 445, image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=400', stock: 85 },
    { id: 51, name: 'Nitrile Gloves Box (100ct)', category: 'lab-supplies', price: 599, rating: 4.5, reviews: 356, image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=400', stock: 120 },
    { id: 52, name: 'Molecular Model Kit', category: 'lab-supplies', price: 1299, rating: 4.8, reviews: 178, image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400', stock: 28 },
    { id: 53, name: 'Digital Lab Scale', category: 'lab-supplies', price: 2499, rating: 4.6, reviews: 123, image: 'https://images.unsplash.com/photo-1583912267550-a1c7c98b3dee?w=400', stock: 15 },
    { id: 54, name: 'Lab Notebook Carbonless', category: 'lab-supplies', price: 449, rating: 4.7, reviews: 267, image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400', stock: 65 },
    
    // Art Supplies
    { id: 55, name: 'Sketch Pad 11x14', category: 'art-supplies', price: 399, rating: 4.7, reviews: 445, image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400', stock: 75 },
    { id: 56, name: 'Acrylic Paint Set (24 colors)', category: 'art-supplies', price: 1299, rating: 4.8, reviews: 356, image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400', stock: 45 },
    { id: 57, name: 'Brush Set Professional (15pc)', category: 'art-supplies', price: 899, rating: 4.6, reviews: 234, image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400', stock: 55 },
    { id: 58, name: 'Colored Pencils (72 pack)', category: 'art-supplies', price: 1799, rating: 4.9, reviews: 523, image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400', stock: 38 },
    { id: 59, name: 'Canvas Panels (10 pack)', category: 'art-supplies', price: 999, rating: 4.5, reviews: 198, image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400', stock: 42 },
    { id: 60, name: 'Watercolor Set Professional', category: 'art-supplies', price: 1599, rating: 4.7, reviews: 289, image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400', stock: 32 },
    
    // Calculators
    { id: 61, name: 'TI-84 Plus CE Graphing Calculator', category: 'calculators', price: 5999, rating: 4.8, reviews: 1234, image: 'https://images.unsplash.com/photo-1611532736572-7bb1d20c4bf7?w=400', stock: 25 },
    { id: 62, name: 'Casio FX-991EX Scientific', category: 'calculators', price: 1499, rating: 4.7, reviews: 892, image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=400', stock: 48 },
    { id: 63, name: 'HP 12C Financial Calculator', category: 'calculators', price: 3499, rating: 4.6, reviews: 445, image: 'https://images.unsplash.com/photo-1611532736572-7bb1d20c4bf7?w=400', stock: 18 },
    { id: 64, name: 'Basic Scientific Calculator', category: 'calculators', price: 399, rating: 4.4, reviews: 567, image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=400', stock: 95 },
  ];

  const filteredProducts = allProducts.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.department && product.department.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'popular': return b.reviews - a.reviews;
      default: return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-maroon-600 to-gold-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">University Bookstore</h1>
          <p className="text-lg text-gray-100">Browse our extensive collection of textbooks, supplies, and more</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2 relative">
              <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-maroon-500 focus:ring-4 focus:ring-maroon-100 transition-all"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setSearchParams({ category: e.target.value });
              }}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-maroon-500 focus:ring-4 focus:ring-maroon-100 transition-all bg-white"
            >
              <option value="all">All Categories</option>
              <option value="textbooks">Textbooks</option>
              <option value="stationery">Stationery</option>
              <option value="electronics">Electronics</option>
              <option value="apparel">Apparel</option>
              <option value="lab-supplies">Lab Supplies</option>
              <option value="art-supplies">Art Supplies</option>
              <option value="calculators">Calculators</option>
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-maroon-500 focus:ring-4 focus:ring-maroon-100 transition-all bg-white"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {/* View Mode and Results Count */}
          <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
            <div className="text-gray-600">
              <span className="font-semibold text-maroon-600">{sortedProducts.length}</span> products found
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === 'grid'
                    ? 'bg-maroon-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <FiGrid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === 'list'
                    ? 'bg-maroon-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <FiList className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {sortedProducts.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-gray-400 mb-4">
              <FiSearch className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600">Try adjusting your filters or search terms</p>
          </div>
        ) : (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'
                : 'space-y-4'
            }
          >
            {sortedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={
                  viewMode === 'grid'
                    ? 'bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group'
                    : 'bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 flex'
                }
              >
                {viewMode === 'grid' ? (
                  <>
                    {/* Grid View */}
                    <Link to={`/products/${product.id}`} className="block">
                      <div className="relative overflow-hidden h-64">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        {product.stock < 20 && (
                          <div className="absolute top-3 right-3 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                            Low Stock
                          </div>
                        )}
                      </div>
                    </Link>
                    <div className="p-4">
                      <Link to={`/products/${product.id}`}>
                        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 hover:text-maroon-600 transition">
                          {product.name}
                        </h3>
                      </Link>
                      {product.author && (
                        <p className="text-sm text-gray-600 mb-2">by {product.author}</p>
                      )}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center text-yellow-500">
                          <FiStar className="fill-current" />
                          <span className="ml-1 text-sm font-semibold text-gray-900">
                            {product.rating}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">({product.reviews} reviews)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-maroon-600">
                          ₱{product.price.toLocaleString()}
                        </div>
                        <button
                          onClick={() => addToCart(product)}
                          className="p-2 bg-maroon-600 text-white rounded-lg hover:bg-maroon-700 transition-all hover:scale-110"
                        >
                          <FiShoppingCart className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* List View */}
                    <Link to={`/products/${product.id}`} className="w-48 flex-shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div>
                        <Link to={`/products/${product.id}`}>
                          <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-maroon-600 transition">
                            {product.name}
                          </h3>
                        </Link>
                        {product.author && (
                          <p className="text-gray-600 mb-2">by {product.author}</p>
                        )}
                        <div className="flex items-center gap-4 mb-3">
                          <div className="flex items-center text-yellow-500">
                            <FiStar className="fill-current" />
                            <span className="ml-1 font-semibold text-gray-900">
                              {product.rating}
                            </span>
                          </div>
                          <span className="text-sm text-gray-500">
                            {product.reviews} reviews
                          </span>
                          <span className="text-sm text-gray-500">
                            {product.stock} in stock
                          </span>
                        </div>
                        {product.isbn && (
                          <p className="text-xs text-gray-500">ISBN: {product.isbn}</p>
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="text-3xl font-bold text-maroon-600">
                          ₱{product.price.toLocaleString()}
                        </div>
                        <button
                          onClick={() => addToCart(product)}
                          className="px-6 py-3 bg-maroon-600 text-white rounded-xl font-semibold hover:bg-maroon-700 transition-all hover:scale-105 flex items-center gap-2"
                        >
                          <FiShoppingCart />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;

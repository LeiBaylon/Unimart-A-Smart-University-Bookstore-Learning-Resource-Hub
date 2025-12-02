/**
 * Product Controller
 * Handles product-related operations
 */

const Product = require('../models/Product');
const logger = require('../utils/logger');

/**
 * @route   GET /api/v1/products
 * @desc    Get all products with filters
 * @access  Public
 */
exports.getAllProducts = async (req, res, next) => {
  try {
    const filters = {
      category: req.query.category,
      search: req.query.search,
      minPrice: req.query.minPrice,
      maxPrice: req.query.maxPrice,
      isRentable: req.query.isRentable === 'true',
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 20
    };

    const products = await Product.findAll(filters);

    res.status(200).json({
      status: 'success',
      results: products.length,
      data: { products }
    });
  } catch (error) {
    logger.error('Get products error:', error);
    next(error);
  }
};

/**
 * @route   GET /api/v1/products/:id
 * @desc    Get single product by ID
 * @access  Public
 */
exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { product }
    });
  } catch (error) {
    logger.error('Get product error:', error);
    next(error);
  }
};

/**
 * @route   GET /api/v1/products/slug/:slug
 * @desc    Get product by slug
 * @access  Public
 */
exports.getProductBySlug = async (req, res, next) => {
  try {
    const product = await Product.findBySlug(req.params.slug);

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { product }
    });
  } catch (error) {
    logger.error('Get product by slug error:', error);
    next(error);
  }
};

/**
 * @route   GET /api/v1/products/featured
 * @desc    Get featured products
 * @access  Public
 */
exports.getFeaturedProducts = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const products = await Product.getFeatured(limit);

    res.status(200).json({
      status: 'success',
      results: products.length,
      data: { products }
    });
  } catch (error) {
    logger.error('Get featured products error:', error);
    next(error);
  }
};

/**
 * @route   POST /api/v1/products/:id/review
 * @desc    Add product review
 * @access  Private
 */
exports.addReview = async (req, res, next) => {
  try {
    const { rating, title, comment } = req.body;
    const productId = req.params.id;
    const userId = req.user.id;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    // Insert review
    const { query } = require('../config/database');
    const result = await query(
      `INSERT INTO product_reviews (product_id, user_id, rating, title, comment)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [productId, userId, rating, title, comment]
    );

    logger.info(`Review added for product ${productId} by user ${userId}`);

    res.status(201).json({
      status: 'success',
      message: 'Review added successfully',
      data: { review: result.rows[0] }
    });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({
        status: 'error',
        message: 'You have already reviewed this product'
      });
    }
    logger.error('Add review error:', error);
    next(error);
  }
};

/**
 * @route   GET /api/v1/products/:id/reviews
 * @desc    Get product reviews
 * @access  Public
 */
exports.getProductReviews = async (req, res, next) => {
  try {
    const { query } = require('../config/database');
    const result = await query(
      `SELECT pr.*, u.first_name, u.last_name
       FROM product_reviews pr
       JOIN users u ON pr.user_id = u.id
       WHERE pr.product_id = $1
       ORDER BY pr.created_at DESC`,
      [req.params.id]
    );

    res.status(200).json({
      status: 'success',
      results: result.rows.length,
      data: { reviews: result.rows }
    });
  } catch (error) {
    logger.error('Get reviews error:', error);
    next(error);
  }
};

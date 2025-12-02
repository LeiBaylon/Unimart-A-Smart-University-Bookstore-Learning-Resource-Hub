/**
 * Admin Controller
 * Handles admin-specific operations
 */

const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');
const logger = require('../utils/logger');
const { query } = require('../config/database');

/**
 * @route   GET /api/v1/admin/dashboard
 * @desc    Get admin dashboard statistics
 * @access  Private/Admin
 */
exports.getDashboard = async (req, res, next) => {
  try {
    // Get date range (default: last 30 days)
    const endDate = new Date();
    const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    // Get order statistics
    const orderStats = await Order.getStatistics(startDate, endDate);

    // Get product count
    const productCount = await query('SELECT COUNT(*) FROM products WHERE is_active = true');

    // Get user count
    const userCount = await query('SELECT COUNT(*) FROM users WHERE is_active = true');

    // Get low stock products
    const lowStockProducts = await Product.getLowStock();

    // Recent orders
    const recentOrders = await Order.findAll({ limit: 10 });

    res.status(200).json({
      status: 'success',
      data: {
        statistics: {
          totalOrders: parseInt(orderStats.total_orders),
          completedOrders: parseInt(orderStats.completed_orders),
          cancelledOrders: parseInt(orderStats.cancelled_orders),
          totalRevenue: parseFloat(orderStats.total_revenue) || 0,
          avgOrderValue: parseFloat(orderStats.avg_order_value) || 0,
          totalProducts: parseInt(productCount.rows[0].count),
          totalUsers: parseInt(userCount.rows[0].count),
          lowStockCount: lowStockProducts.length
        },
        lowStockProducts: lowStockProducts.slice(0, 5),
        recentOrders
      }
    });
  } catch (error) {
    logger.error('Get dashboard error:', error);
    next(error);
  }
};

/**
 * @route   POST /api/v1/admin/products
 * @desc    Create new product
 * @access  Private/Admin
 */
exports.createProduct = async (req, res, next) => {
  try {
    const productData = {
      name: req.body.name,
      slug: req.body.slug || req.body.name.toLowerCase().replace(/\s+/g, '-'),
      sku: req.body.sku,
      categoryId: req.body.categoryId,
      description: req.body.description,
      shortDescription: req.body.shortDescription,
      price: req.body.price,
      compareAtPrice: req.body.compareAtPrice,
      stockQuantity: req.body.stockQuantity,
      lowStockThreshold: req.body.lowStockThreshold,
      isbn: req.body.isbn,
      author: req.body.author,
      publisher: req.body.publisher,
      edition: req.body.edition,
      isRentable: req.body.isRentable,
      rentalPrice: req.body.rentalPrice,
      imageUrl: req.body.imageUrl,
      tags: req.body.tags
    };

    const product = await Product.create(productData);

    logger.info(`Product created: ${product.name} (${product.sku})`);

    res.status(201).json({
      status: 'success',
      message: 'Product created successfully',
      data: { product }
    });
  } catch (error) {
    logger.error('Create product error:', error);
    next(error);
  }
};

/**
 * @route   PUT /api/v1/admin/products/:id
 * @desc    Update product
 * @access  Private/Admin
 */
exports.updateProduct = async (req, res, next) => {
  try {
    const updates = {
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      stock_quantity: req.body.stockQuantity,
      category_id: req.body.categoryId,
      is_active: req.body.isActive,
      is_featured: req.body.isFeatured,
      image_url: req.body.imageUrl,
      tags: req.body.tags
    };

    // Remove undefined values
    Object.keys(updates).forEach(key => updates[key] === undefined && delete updates[key]);

    const product = await Product.update(req.params.id, updates);

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    logger.info(`Product updated: ${product.id}`);

    res.status(200).json({
      status: 'success',
      message: 'Product updated successfully',
      data: { product }
    });
  } catch (error) {
    logger.error('Update product error:', error);
    next(error);
  }
};

/**
 * @route   DELETE /api/v1/admin/products/:id
 * @desc    Delete product (soft delete)
 * @access  Private/Admin
 */
exports.deleteProduct = async (req, res, next) => {
  try {
    await Product.delete(req.params.id);

    logger.info(`Product deleted: ${req.params.id}`);

    res.status(200).json({
      status: 'success',
      message: 'Product deleted successfully'
    });
  } catch (error) {
    logger.error('Delete product error:', error);
    next(error);
  }
};

/**
 * @route   GET /api/v1/admin/orders
 * @desc    Get all orders
 * @access  Private/Admin
 */
exports.getAllOrders = async (req, res, next) => {
  try {
    const filters = {
      status: req.query.status,
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 20
    };

    const orders = await Order.findAll(filters);

    res.status(200).json({
      status: 'success',
      results: orders.length,
      data: { orders }
    });
  } catch (error) {
    logger.error('Get all orders error:', error);
    next(error);
  }
};

/**
 * @route   PUT /api/v1/admin/orders/:id/status
 * @desc    Update order status
 * @access  Private/Admin
 */
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    const order = await Order.updateStatus(req.params.id, status);

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    logger.info(`Order ${order.order_number} status updated to ${status}`);

    res.status(200).json({
      status: 'success',
      message: 'Order status updated',
      data: { order }
    });
  } catch (error) {
    logger.error('Update order status error:', error);
    next(error);
  }
};

/**
 * @route   GET /api/v1/admin/users
 * @desc    Get all users
 * @access  Private/Admin
 */
exports.getAllUsers = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const offset = parseInt(req.query.offset) || 0;

    const users = await User.findAll(limit, offset);

    res.status(200).json({
      status: 'success',
      results: users.length,
      data: { users }
    });
  } catch (error) {
    logger.error('Get all users error:', error);
    next(error);
  }
};

/**
 * @route   PUT /api/v1/admin/inventory/:id
 * @desc    Update product inventory
 * @access  Private/Admin
 */
exports.updateInventory = async (req, res, next) => {
  try {
    const { quantityChange, changeType } = req.body;

    const newStock = await Product.updateStock(
      req.params.id,
      quantityChange,
      changeType || 'adjustment'
    );

    logger.info(`Inventory updated for product ${req.params.id}: ${quantityChange}`);

    res.status(200).json({
      status: 'success',
      message: 'Inventory updated',
      data: { newStock }
    });
  } catch (error) {
    logger.error('Update inventory error:', error);
    next(error);
  }
};

/**
 * @route   GET /api/v1/admin/reports/sales
 * @desc    Get sales report
 * @access  Private/Admin
 */
exports.getSalesReport = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;

    const salesData = await query(
      `SELECT 
        DATE(created_at) as date,
        COUNT(*) as total_orders,
        SUM(CASE WHEN status != 'cancelled' THEN total ELSE 0 END) as revenue,
        SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) as completed_orders
       FROM orders
       WHERE created_at BETWEEN $1 AND $2
       GROUP BY DATE(created_at)
       ORDER BY date DESC`,
      [startDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), endDate || new Date()]
    );

    res.status(200).json({
      status: 'success',
      data: { salesData: salesData.rows }
    });
  } catch (error) {
    logger.error('Get sales report error:', error);
    next(error);
  }
};

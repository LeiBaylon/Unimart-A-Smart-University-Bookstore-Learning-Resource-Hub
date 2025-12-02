/**
 * Order Controller
 * Handles order creation and management
 */

const Order = require('../models/Order');
const Cart = require('../models/Cart');
const logger = require('../utils/logger');

/**
 * @route   POST /api/v1/orders
 * @desc    Create new order
 * @access  Private
 */
exports.createOrder = async (req, res, next) => {
  try {
    const { items, shippingAddress, billingAddress, paymentMethod } = req.body;

    // Calculate totals
    let subtotal = 0;
    const processedItems = items.map(item => {
      const itemTotal = item.quantity * item.price;
      subtotal += itemTotal;
      return {
        ...item,
        subtotal: itemTotal
      };
    });

    const tax = subtotal * 0.12; // 12% VAT
    const shippingFee = subtotal >= 1000 ? 0 : 100; // Free shipping over ₱1000
    const discount = 0; // Apply coupon logic here
    const total = subtotal + tax + shippingFee - discount;

    const orderData = {
      userId: req.user.id,
      items: processedItems,
      subtotal,
      tax,
      shippingFee,
      discount,
      total,
      paymentMethod,
      shippingAddress,
      billingAddress
    };

    const order = await Order.create(orderData);

    logger.info(`Order created: ${order.order_number} by user ${req.user.id}`);

    res.status(201).json({
      status: 'success',
      message: 'Order placed successfully',
      data: { order }
    });
  } catch (error) {
    logger.error('Create order error:', error);
    next(error);
  }
};

/**
 * @route   GET /api/v1/orders
 * @desc    Get user's orders
 * @access  Private
 */
exports.getMyOrders = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const offset = (page - 1) * limit;

    const orders = await Order.findByUserId(req.user.id, limit, offset);

    res.status(200).json({
      status: 'success',
      results: orders.length,
      data: { orders }
    });
  } catch (error) {
    logger.error('Get orders error:', error);
    next(error);
  }
};

/**
 * @route   GET /api/v1/orders/:id
 * @desc    Get order by ID
 * @access  Private
 */
exports.getOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id, req.user.id);

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { order }
    });
  } catch (error) {
    logger.error('Get order error:', error);
    next(error);
  }
};

/**
 * @route   PUT /api/v1/orders/:id/cancel
 * @desc    Cancel order
 * @access  Private
 */
exports.cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id, req.user.id);

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    if (order.status !== 'pending' && order.status !== 'processing') {
      return res.status(400).json({
        status: 'error',
        message: 'Order cannot be cancelled at this stage'
      });
    }

    const updatedOrder = await Order.updateStatus(req.params.id, 'cancelled');

    logger.info(`Order cancelled: ${order.order_number}`);

    res.status(200).json({
      status: 'success',
      message: 'Order cancelled successfully',
      data: { order: updatedOrder }
    });
  } catch (error) {
    logger.error('Cancel order error:', error);
    next(error);
  }
};

/**
 * @route   POST /api/v1/orders/checkout
 * @desc    Checkout cart items
 * @access  Private
 */
exports.checkoutCart = async (req, res, next) => {
  try {
    const { shippingAddress, billingAddress, paymentMethod } = req.body;

    // Get cart items
    const cartItems = await Cart.getByUserId(req.user.id);

    if (cartItems.length === 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Cart is empty'
      });
    }

    // Transform cart items to order items
    const items = cartItems.map(item => ({
      productId: item.product_id,
      name: item.name,
      sku: item.slug,
      quantity: item.quantity,
      price: item.is_rental ? item.rental_price : item.price,
      isRental: item.is_rental,
      rentalDueDate: item.is_rental ? new Date(Date.now() + 120 * 24 * 60 * 60 * 1000) : null
    }));

    // Calculate totals
    let subtotal = 0;
    const processedItems = items.map(item => {
      const itemTotal = item.quantity * item.price;
      subtotal += itemTotal;
      return {
        ...item,
        subtotal: itemTotal
      };
    });

    const tax = subtotal * 0.12;
    const shippingFee = subtotal >= 1000 ? 0 : 100;
    const discount = 0;
    const total = subtotal + tax + shippingFee - discount;

    const orderData = {
      userId: req.user.id,
      items: processedItems,
      subtotal,
      tax,
      shippingFee,
      discount,
      total,
      paymentMethod,
      shippingAddress,
      billingAddress
    };

    const order = await Order.create(orderData);

    logger.info(`Checkout completed: ${order.order_number}`);

    res.status(201).json({
      status: 'success',
      message: 'Order placed successfully',
      data: { order }
    });
  } catch (error) {
    logger.error('Checkout error:', error);
    next(error);
  }
};

/**
 * Cart Controller
 * Handles shopping cart operations
 */

const Cart = require('../models/Cart');
const Product = require('../models/Product');
const logger = require('../utils/logger');

/**
 * @route   GET /api/v1/cart
 * @desc    Get user's cart
 * @access  Private
 */
exports.getCart = async (req, res, next) => {
  try {
    const cartItems = await Cart.getByUserId(req.user.id);
    const cartTotal = await Cart.getCartTotal(req.user.id);

    res.status(200).json({
      status: 'success',
      data: {
        items: cartItems,
        summary: {
          total: parseFloat(cartTotal.total) || 0,
          itemCount: parseInt(cartTotal.item_count) || 0
        }
      }
    });
  } catch (error) {
    logger.error('Get cart error:', error);
    next(error);
  }
};

/**
 * @route   POST /api/v1/cart
 * @desc    Add item to cart
 * @access  Private
 */
exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity, isRental } = req.body;

    // Verify product exists and has stock
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    if (product.stock_quantity < quantity) {
      return res.status(400).json({
        status: 'error',
        message: 'Insufficient stock available'
      });
    }

    if (isRental && !product.is_rentable) {
      return res.status(400).json({
        status: 'error',
        message: 'This product is not available for rental'
      });
    }

    const cartItem = await Cart.addItem(req.user.id, productId, quantity, isRental);

    logger.info(`User ${req.user.id} added product ${productId} to cart`);

    res.status(201).json({
      status: 'success',
      message: 'Item added to cart',
      data: { cartItem }
    });
  } catch (error) {
    logger.error('Add to cart error:', error);
    next(error);
  }
};

/**
 * @route   PUT /api/v1/cart/:id
 * @desc    Update cart item quantity
 * @access  Private
 */
exports.updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const cartItemId = req.params.id;

    if (quantity < 1) {
      return res.status(400).json({
        status: 'error',
        message: 'Quantity must be at least 1'
      });
    }

    const updatedItem = await Cart.updateQuantity(cartItemId, req.user.id, quantity);

    if (!updatedItem) {
      return res.status(404).json({
        status: 'error',
        message: 'Cart item not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Cart updated',
      data: { cartItem: updatedItem }
    });
  } catch (error) {
    logger.error('Update cart error:', error);
    next(error);
  }
};

/**
 * @route   DELETE /api/v1/cart/:id
 * @desc    Remove item from cart
 * @access  Private
 */
exports.removeFromCart = async (req, res, next) => {
  try {
    await Cart.removeItem(req.params.id, req.user.id);

    logger.info(`User ${req.user.id} removed item from cart`);

    res.status(200).json({
      status: 'success',
      message: 'Item removed from cart'
    });
  } catch (error) {
    logger.error('Remove from cart error:', error);
    next(error);
  }
};

/**
 * @route   DELETE /api/v1/cart
 * @desc    Clear cart
 * @access  Private
 */
exports.clearCart = async (req, res, next) => {
  try {
    await Cart.clearCart(req.user.id);

    logger.info(`User ${req.user.id} cleared cart`);

    res.status(200).json({
      status: 'success',
      message: 'Cart cleared'
    });
  } catch (error) {
    logger.error('Clear cart error:', error);
    next(error);
  }
};

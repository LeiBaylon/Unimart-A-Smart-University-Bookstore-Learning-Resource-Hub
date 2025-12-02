/**
 * Cart Routes
 */

const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');
const { validateCartItem, handleValidation } = require('../middleware/validator');

// All cart routes require authentication
router.use(protect);

router.get('/', cartController.getCart);
router.post('/', validateCartItem, handleValidation, cartController.addToCart);
router.put('/:id', cartController.updateCartItem);
router.delete('/:id', cartController.removeFromCart);
router.delete('/', cartController.clearCart);

module.exports = router;

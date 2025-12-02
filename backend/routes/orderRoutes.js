/**
 * Order Routes
 */

const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { validateOrder, validateId, handleValidation } = require('../middleware/validator');

// All order routes require authentication
router.use(protect);

router.post('/', validateOrder, handleValidation, orderController.createOrder);
router.post('/checkout', validateOrder, handleValidation, orderController.checkoutCart);
router.get('/', orderController.getMyOrders);
router.get('/:id', validateId, handleValidation, orderController.getOrder);
router.put('/:id/cancel', validateId, handleValidation, orderController.cancelOrder);

module.exports = router;

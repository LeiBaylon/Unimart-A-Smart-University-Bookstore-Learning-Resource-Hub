/**
 * Product Routes
 */

const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');
const { validateId, handleValidation } = require('../middleware/validator');

// Public routes
router.get('/', productController.getAllProducts);
router.get('/featured', productController.getFeaturedProducts);
router.get('/slug/:slug', productController.getProductBySlug);
router.get('/:id', validateId, handleValidation, productController.getProduct);
router.get('/:id/reviews', validateId, handleValidation, productController.getProductReviews);

// Protected routes
router.post('/:id/review', protect, validateId, handleValidation, productController.addReview);

module.exports = router;

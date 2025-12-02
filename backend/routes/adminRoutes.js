/**
 * Admin Routes
 */

const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { validateProduct, validateId, handleValidation } = require('../middleware/validator');

// All admin routes require authentication and admin role
router.use(protect);
router.use(authorize('admin', 'super_admin'));

// Dashboard
router.get('/dashboard', adminController.getDashboard);

// Product management
router.post('/products', validateProduct, handleValidation, adminController.createProduct);
router.put('/products/:id', validateId, handleValidation, adminController.updateProduct);
router.delete('/products/:id', validateId, handleValidation, adminController.deleteProduct);

// Order management
router.get('/orders', adminController.getAllOrders);
router.put('/orders/:id/status', validateId, handleValidation, adminController.updateOrderStatus);

// User management
router.get('/users', adminController.getAllUsers);

// Inventory management
router.put('/inventory/:id', validateId, handleValidation, adminController.updateInventory);

// Reports
router.get('/reports/sales', adminController.getSalesReport);

module.exports = router;

/**
 * Helper Utility Functions
 */

/**
 * Generate a slug from a string
 * @param {String} text - Text to slugify
 * @returns {String} Slugified text
 */
exports.slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')        // Replace spaces with -
    .replace(/[^\w\-]+/g, '')    // Remove all non-word chars
    .replace(/\-\-+/g, '-')      // Replace multiple - with single -
    .replace(/^-+/, '')          // Trim - from start of text
    .replace(/-+$/, '');         // Trim - from end of text
};

/**
 * Format currency
 * @param {Number} amount - Amount to format
 * @returns {String} Formatted currency
 */
exports.formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP'
  }).format(amount);
};

/**
 * Paginate results
 * @param {Number} page - Current page
 * @param {Number} limit - Items per page
 * @returns {Object} Pagination info
 */
exports.paginate = (page = 1, limit = 20) => {
  const offset = (page - 1) * limit;
  return { offset, limit };
};

/**
 * Calculate order total
 * @param {Array} items - Order items
 * @param {Object} options - Tax rate, shipping, discount
 * @returns {Object} Total breakdown
 */
exports.calculateOrderTotal = (items, options = {}) => {
  const { taxRate = 0.12, shippingFee = 0, discount = 0 } = options;
  
  const subtotal = items.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);

  const tax = subtotal * taxRate;
  const total = subtotal + tax + shippingFee - discount;

  return {
    subtotal: parseFloat(subtotal.toFixed(2)),
    tax: parseFloat(tax.toFixed(2)),
    shippingFee: parseFloat(shippingFee.toFixed(2)),
    discount: parseFloat(discount.toFixed(2)),
    total: parseFloat(total.toFixed(2))
  };
};

/**
 * Validate email format
 * @param {String} email - Email to validate
 * @returns {Boolean} Is valid
 */
exports.isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Generate random string
 * @param {Number} length - Length of string
 * @returns {String} Random string
 */
exports.generateRandomString = (length = 10) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

/**
 * Sanitize user input
 * @param {String} input - Input to sanitize
 * @returns {String} Sanitized input
 */
exports.sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input.trim().replace(/[<>]/g, '');
};

/**
 * Calculate rental due date
 * @param {Number} days - Rental period in days
 * @returns {Date} Due date
 */
exports.calculateRentalDueDate = (days = 120) => {
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + days);
  return dueDate;
};

/**
 * Format date
 * @param {Date} date - Date to format
 * @returns {String} Formatted date
 */
exports.formatDate = (date) => {
  return new Intl.DateTimeFormat('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(date));
};

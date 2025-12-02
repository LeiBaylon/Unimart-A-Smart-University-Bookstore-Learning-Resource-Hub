/**
 * Global Error Handler Middleware
 * Centralized error handling for the application
 */

const logger = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
  // Log error
  logger.error('Error occurred:', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method
  });

  // Default error
  let error = {
    status: 'error',
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  };

  // Specific error types
  if (err.name === 'ValidationError') {
    error.statusCode = 400;
    error.message = 'Validation Error';
    error.errors = Object.values(err.errors).map(e => e.message);
  }

  if (err.code === '23505') { // PostgreSQL unique violation
    error.statusCode = 400;
    error.message = 'Duplicate field value entered';
  }

  if (err.code === '23503') { // PostgreSQL foreign key violation
    error.statusCode = 400;
    error.message = 'Referenced resource not found';
  }

  if (err.name === 'JsonWebTokenError') {
    error.statusCode = 401;
    error.message = 'Invalid token';
  }

  if (err.name === 'TokenExpiredError') {
    error.statusCode = 401;
    error.message = 'Token expired';
  }

  // Send response
  res.status(error.statusCode || err.statusCode || 500).json(error);
};

module.exports = errorHandler;

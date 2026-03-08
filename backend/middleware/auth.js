// Authentication and Authorization Middleware
const jwt = require('jsonwebtoken');

/**
 * Middleware to verify JWT token
 * Attaches user data to req.user
 */
const authMiddleware = (req, res, next) => {
  try {
    // Extract token from Authorization header
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided. Please login.'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token'
    });
  }
};

/**
 * Middleware to check if user is Admin
 * Must be used after authMiddleware
 */
const adminMiddleware = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin privileges required.'
    });
  }
  next();
};

/**
 * Middleware to check if user is Staff or Admin
 * Must be used after authMiddleware
 */
const staffOrAdminMiddleware = (req, res, next) => {
  if (!['staff', 'admin'].includes(req.user?.role)) {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Staff or Admin privileges required.'
    });
  }
  next();
};

module.exports = {
  authMiddleware,
  adminMiddleware,
  staffOrAdminMiddleware
};

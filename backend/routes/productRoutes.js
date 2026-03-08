// Product Routes
const express = require('express');
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

// Protected routes - all require authentication
router.use(authMiddleware);

// Admin only routes
router.post('/', adminMiddleware, createProduct);
router.put('/:id', adminMiddleware, updateProduct);
router.delete('/:id', adminMiddleware, deleteProduct);

// Public (authenticated) routes
router.get('/', getAllProducts);
router.get('/:id', getProductById);

module.exports = router;

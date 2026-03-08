// Sales Routes
const express = require('express');
const {
  createSale,
  getAllSales,
  getSaleById,
  deleteSale
} = require('../controllers/saleController');
const { authMiddleware, adminMiddleware, staffOrAdminMiddleware } = require('../middleware/auth');

const router = express.Router();

// Protected routes
router.use(authMiddleware);

// Staff and Admin can create sales
router.post('/', staffOrAdminMiddleware, createSale);

// Get sales
router.get('/', getAllSales);
router.get('/:id', getSaleById);

// Admin only - delete sales
router.delete('/:id', adminMiddleware, deleteSale);

module.exports = router;

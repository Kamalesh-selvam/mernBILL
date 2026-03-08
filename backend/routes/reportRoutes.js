// Reports Routes
const express = require('express');
const {
  getDailySalesReport,
  getMonthlySalesReport,
  getOverallStats,
  getTopSellingProducts,
  getSalesByDateRange,
  getLowStockProducts
} = require('../controllers/reportController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

// All report endpoints require authentication and admin role
router.use(authMiddleware, adminMiddleware);

// Report endpoints
router.get('/daily', getDailySalesReport);
router.get('/monthly', getMonthlySalesReport);
router.get('/overall-stats', getOverallStats);
router.get('/top-products', getTopSellingProducts);
router.get('/sales-by-range', getSalesByDateRange);
router.get('/low-stock', getLowStockProducts);

module.exports = router;

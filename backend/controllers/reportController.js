// Reports & Analytics Controller
const { Sale, Product } = require('../models');

/**
 * Get Daily Sales Report (Admin Only)
 * GET /api/reports/daily?date=YYYY-MM-DD
 * If no date provided, returns today's report
 */
exports.getDailySalesReport = async (req, res) => {
  try {
    let date = new Date(req.query.date || new Date());
    date.setHours(0, 0, 0, 0);

    const nextDate = new Date(date);
    nextDate.setDate(nextDate.getDate() + 1);

    // MongoDB Aggregation Pipeline
    const report = await Sale.aggregate([
      {
        $match: {
          saleDate: {
            $gte: date,
            $lt: nextDate
          }
        }
      },
      {
        $group: {
          _id: null,
          totalSales: { $sum: 1 },
          totalRevenue: { $sum: '$finalAmount' },
          totalGST: { $sum: '$totalGSTAmount' },
          totalBeforeGST: { $sum: '$totalAmount' }
        }
      }
    ]);

    const result = report[0] || {
      totalSales: 0,
      totalRevenue: 0,
      totalGST: 0,
      totalBeforeGST: 0
    };

    return res.status(200).json({
      success: true,
      date: date.toISOString().split('T')[0],
      data: result
    });
  } catch (error) {
    console.error('Get daily report error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching daily report',
      error: error.message
    });
  }
};

/**
 * Get Monthly Sales Report (Admin Only)
 * GET /api/reports/monthly?month=YYYY-MM
 * If no month provided, returns current month
 */
exports.getMonthlySalesReport = async (req, res) => {
  try {
    let monthString = req.query.month || new Date().toISOString().substring(0, 7);
    const [year, month] = monthString.split('-');

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 1);

    // MongoDB Aggregation Pipeline
    const report = await Sale.aggregate([
      {
        $match: {
          saleDate: {
            $gte: startDate,
            $lt: endDate
          }
        }
      },
      {
        $group: {
          _id: null,
          totalSales: { $sum: 1 },
          totalRevenue: { $sum: '$finalAmount' },
          totalGST: { $sum: '$totalGSTAmount' },
          totalBeforeGST: { $sum: '$totalAmount' }
        }
      }
    ]);

    const result = report[0] || {
      totalSales: 0,
      totalRevenue: 0,
      totalGST: 0,
      totalBeforeGST: 0
    };

    return res.status(200).json({
      success: true,
      month: monthString,
      data: result
    });
  } catch (error) {
    console.error('Get monthly report error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching monthly report',
      error: error.message
    });
  }
};

/**
 * Get Overall Statistics (Admin Only)
 * GET /api/reports/overall-stats
 */
exports.getOverallStats = async (req, res) => {
  try {
    // MongoDB Aggregation Pipeline for overall stats
    const stats = await Sale.aggregate([
      {
        $group: {
          _id: null,
          totalSales: { $sum: 1 },
          totalRevenue: { $sum: '$finalAmount' },
          totalGST: { $sum: '$totalGSTAmount' },
          totalBeforeGST: { $sum: '$totalAmount' },
          averageOrderValue: { $avg: '$finalAmount' }
        }
      }
    ]);

    const result = stats[0] || {
      totalSales: 0,
      totalRevenue: 0,
      totalGST: 0,
      totalBeforeGST: 0,
      averageOrderValue: 0
    };

    return res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Get overall stats error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching overall statistics',
      error: error.message
    });
  }
};

/**
 * Get Top Selling Products (Admin Only)
 * GET /api/reports/top-products?limit=10
 */
exports.getTopSellingProducts = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    // MongoDB Aggregation Pipeline for top products
    const topProducts = await Sale.aggregate([
      {
        $unwind: '$products'
      },
      {
        $group: {
          _id: '$products.productName',
          totalQuantitySold: { $sum: '$products.quantity' },
          totalRevenue: { $sum: '$products.total' },
          totalGSTGenerated: { $sum: '$products.gstAmount' },
          averagePrice: { $avg: '$products.price' },
          numberOfSales: { $sum: 1 }
        }
      },
      {
        $sort: { totalQuantitySold: -1 }
      },
      {
        $limit: limit
      },
      {
        $project: {
          _id: 0,
          productName: '$_id',
          totalQuantitySold: 1,
          totalRevenue: 1,
          totalGSTGenerated: 1,
          averagePrice: 1,
          numberOfSales: 1
        }
      }
    ]);

    return res.status(200).json({
      success: true,
      count: topProducts.length,
      data: topProducts
    });
  } catch (error) {
    console.error('Get top products error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching top products',
      error: error.message
    });
  }
};

/**
 * Get Sales by Date Range (Admin Only)
 * GET /api/reports/sales-by-range?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
 */
exports.getSalesByDateRange = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: 'Please provide startDate and endDate'
      });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);

    // MongoDB Aggregation Pipeline
    const report = await Sale.aggregate([
      {
        $match: {
          saleDate: {
            $gte: start,
            $lte: end
          }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$saleDate' }
          },
          totalSales: { $sum: 1 },
          totalRevenue: { $sum: '$finalAmount' },
          totalGST: { $sum: '$totalGSTAmount' }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    return res.status(200).json({
      success: true,
      startDate,
      endDate,
      data: report
    });
  } catch (error) {
    console.error('Get sales by range error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching sales report',
      error: error.message
    });
  }
};

/**
 * Get Products with Low Stock (Admin Only)
 * GET /api/reports/low-stock
 */
exports.getLowStockProducts = async (req, res) => {
  try {
    const products = await Product.find({ stock: { $lt: 5 } }).sort({ stock: 1 });

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    console.error('Get low stock error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching low stock products',
      error: error.message
    });
  }
};

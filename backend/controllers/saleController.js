// Sales/Billing Controller
const { Sale, Product } = require('../models');

/**
 * Create Sale Record (Staff & Admin)
 * POST /api/sales
 * Body: { products: [{ productId, quantity }, ...] }
 */
exports.createSale = async (req, res) => {
  try {
    const { products } = req.body;

    // Validate input
    if (!products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid products array'
      });
    }

    // Detailed product information for sale record
    const saleProducts = [];
    let totalAmount = 0;
    let totalGSTAmount = 0;

    // Process each product
    for (const item of products) {
      const product = await Product.findById(item.productId);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product not found: ${item.productId}`
        });
      }

      // Check stock
      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}. Available: ${product.stock}`
        });
      }

      // Calculate amounts
      const subtotal = product.price * item.quantity;
      const gstAmount = (subtotal * product.gstPercentage) / 100;
      const itemTotal = subtotal + gstAmount;

      saleProducts.push({
        productId: product._id,
        productName: product.name,
        quantity: item.quantity,
        price: product.price,
        gstPercentage: product.gstPercentage,
        subtotal,
        gstAmount,
        total: itemTotal
      });

      totalAmount += subtotal;
      totalGSTAmount += gstAmount;

      // Update product stock
      product.stock -= item.quantity;
      await product.save();
    }

    // Create sale record
    const sale = new Sale({
      products: saleProducts,
      totalAmount,
      totalGSTAmount,
      finalAmount: totalAmount + totalGSTAmount,
      createdBy: req.user.userId,
      saleDate: new Date()
    });

    await sale.save();

    // Populate user details
    await sale.populate('createdBy', 'name email');

    return res.status(201).json({
      success: true,
      message: 'Sale created successfully',
      data: sale
    });
  } catch (error) {
    console.error('Create sale error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error creating sale',
      error: error.message
    });
  }
};

/**
 * Get All Sales
 * GET /api/sales
 */
exports.getAllSales = async (req, res) => {
  try {
    const sales = await Sale.find()
      .populate('createdBy', 'name email')
      .sort({ saleDate: -1 });

    return res.status(200).json({
      success: true,
      count: sales.length,
      data: sales
    });
  } catch (error) {
    console.error('Get sales error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching sales',
      error: error.message
    });
  }
};

/**
 * Get Single Sale
 * GET /api/sales/:id
 */
exports.getSaleById = async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id).populate('createdBy', 'name email');

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: 'Sale not found'
      });
    }

    return res.status(200).json({
      success: true,
      data: sale
    });
  } catch (error) {
    console.error('Get sale error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching sale',
      error: error.message
    });
  }
};

/**
 * Delete Sale (Admin Only)
 * DELETE /api/sales/:id
 */
exports.deleteSale = async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id);

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: 'Sale not found'
      });
    }

    // Restore product stock
    for (const item of sale.products) {
      const product = await Product.findById(item.productId);
      if (product) {
        product.stock += item.quantity;
        await product.save();
      }
    }

    // Delete sale
    await Sale.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Sale deleted successfully'
    });
  } catch (error) {
    console.error('Delete sale error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error deleting sale',
      error: error.message
    });
  }
};

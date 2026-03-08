// Product Controller
const { Product } = require('../models');

/**
 * Create Product (Admin Only)
 * POST /api/products
 * Body: { name, price, gstPercentage, stock, image }
 */
exports.createProduct = async (req, res) => {
  try {
    const { name, price, gstPercentage, stock, image } = req.body;

    // Validate required fields
    if (!name || price === undefined || stock === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, price, and stock'
      });
    }

    // Validate price
    if (price <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Price must be greater than 0'
      });
    }

    // Create product
    const product = new Product({
      name,
      price,
      gstPercentage: gstPercentage || 18,
      stock,
      image: image || 'https://via.placeholder.com/200?text=No+Image',
      createdBy: req.user.userId
    });

    await product.save();

    return res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  } catch (error) {
    console.error('Create product error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error creating product',
      error: error.message
    });
  }
};

/**
 * Get All Products
 * GET /api/products
 */
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    // Add low stock alert
    const productsWithAlert = products.map(product => ({
      ...product.toObject(),
      lowStockAlert: product.stock < 5
    }));

    return res.status(200).json({
      success: true,
      count: productsWithAlert.length,
      data: productsWithAlert
    });
  } catch (error) {
    console.error('Get products error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    });
  }
};

/**
 * Get Single Product
 * GET /api/products/:id
 */
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('createdBy', 'name email');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const productData = {
      ...product.toObject(),
      lowStockAlert: product.stock < 5
    };

    return res.status(200).json({
      success: true,
      data: productData
    });
  } catch (error) {
    console.error('Get product error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error fetching product',
      error: error.message
    });
  }
};

/**
 * Update Product (Admin Only)
 * PUT /api/products/:id
 * Body: { name, price, gstPercentage, stock, image }
 */
exports.updateProduct = async (req, res) => {
  try {
    const { name, price, gstPercentage, stock, image } = req.body;

    // Find product
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Update fields
    if (name) product.name = name;
    if (price !== undefined && price > 0) product.price = price;
    if (gstPercentage !== undefined) product.gstPercentage = gstPercentage;
    if (stock !== undefined) product.stock = stock;
    if (image) product.image = image;

    await product.save();

    const updatedProduct = {
      ...product.toObject(),
      lowStockAlert: product.stock < 5
    };

    return res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: updatedProduct
    });
  } catch (error) {
    console.error('Update product error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error updating product',
      error: error.message
    });
  }
};

/**
 * Delete Product (Admin Only)
 * DELETE /api/products/:id
 */
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      data: product
    });
  } catch (error) {
    console.error('Delete product error:', error);
    return res.status(500).json({
      success: false,
      message: 'Error deleting product',
      error: error.message
    });
  }
};

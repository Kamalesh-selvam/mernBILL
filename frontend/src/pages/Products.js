// Product Management Page
import React, { useEffect, useState } from 'react';
import { productService } from '../services/api';
import '../styles/products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    gstPercentage: 18,
    stock: '',
    image: ''
  });

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getAllProducts();
      setProducts(response.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'price' || name === 'gstPercentage' || name === 'stock'
        ? parseFloat(value) || ''
        : value
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.price || formData.stock === '') {
      setError('Please fill in all required fields');
      return;
    }

    try {
      if (editingId) {
        // Update product
        await productService.updateProduct(editingId, formData);
        setError('');
      } else {
        // Create product
        await productService.createProduct(formData);
        setError('');
      }

      // Reset form and fetch products
      setShowForm(false);
      setEditingId(null);
      setFormData({ name: '', price: '', gstPercentage: 18, stock: '', image: '' });
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Operation failed');
    }
  };

  // Handle edit
  const handleEdit = (product) => {
    setEditingId(product._id);
    setFormData({
      name: product.name,
      price: product.price,
      gstPercentage: product.gstPercentage,
      stock: product.stock,
      image: product.image || ''
    });
    setShowForm(true);
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productService.deleteProduct(id);
        fetchProducts();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete product');
      }
    }
  };

  // Handle cancel form
  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ name: '', price: '', gstPercentage: 18, stock: '', image: '' });
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div className="products-container">
      <div className="products-header">
        <h1>Product Management</h1>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn btn-primary">
            + Add Product
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      {/* Product Form */}
      {showForm && (
        <div className="form-card">
          <h2>{editingId ? 'Edit Product' : 'Add New Product'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Product Name:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter product name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="price">Price (₹):</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="Enter price"
                  min="0"
                  step="0.01"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="gstPercentage">GST (%):</label>
                <input
                  type="number"
                  id="gstPercentage"
                  name="gstPercentage"
                  value={formData.gstPercentage}
                  onChange={handleInputChange}
                  min="0"
                  max="100"
                  step="0.01"
                />
              </div>

              <div className="form-group">
                <label htmlFor="stock">Stock:</label>
                <input
                  type="number"
                  id="stock"
                  name="stock"
                  value={formData.stock}
                  onChange={handleInputChange}
                  placeholder="Enter stock quantity"
                  min="0"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group full-width">
                <label htmlFor="image">Product Image URL:</label>
                <input
                  type="url"
                  id="image"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="Enter image URL (e.g., https://example.com/image.jpg)"
                />
              </div>
            </div>

            {formData.image && (
              <div className="image-preview">
                <p>Preview:</p>
                <img
                  src={formData.image}
                  alt="Product preview"
                  onError={(e) => e.target.src = 'https://via.placeholder.com/100?text=Invalid'}
                />
              </div>
            )}

            <div className="form-actions">
              <button type="submit" className="btn btn-success">
                {editingId ? 'Update' : 'Create'}
              </button>
              <button type="button" onClick={handleCancel} className="btn btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Products Table */}
      {products.length > 0 ? (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Price (₹)</th>
                <th>GST (%)</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>
                    <img
                      src={product.image || 'https://via.placeholder.com/50?text=No+Image'}
                      alt={product.name}
                      className="product-thumbnail"
                      onError={(e) => e.target.src = 'https://via.placeholder.com/50?text=No+Image'}
                    />
                  </td>
                  <td>{product.name}</td>
                  <td>{product.price.toFixed(2)}</td>
                  <td>{product.gstPercentage}%</td>
                  <td>
                    {product.stock}
                    {product.lowStockAlert && <span className="badge">⚠️ Low</span>}
                  </td>
                  <td>
                    {product.lowStockAlert ? (
                      <span className="status-low">Low Stock</span>
                    ) : (
                      <span className="status-ok">In Stock</span>
                    )}
                  </td>
                  <td className="actions">
                    <button
                      onClick={() => handleEdit(product)}
                      className="btn btn-sm btn-info"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="btn btn-sm btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <p>No products found. Create your first product!</p>
        </div>
      )}
    </div>
  );
};

export default Products;

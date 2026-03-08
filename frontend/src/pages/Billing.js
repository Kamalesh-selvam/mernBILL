// Billing/Sales Page
import React, { useEffect, useState } from 'react';
import { productService, saleService } from '../services/api';
import '../styles/billing.css';

const Billing = () => {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [salesHistory, setSalesHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('billing'); // 'billing' or 'history'

  // Fetch products
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [productsRes, historyRes] = await Promise.all([
          productService.getAllProducts(),
          saleService.getAllSales()
        ]);

        setProducts(productsRes.data.data);
        setSalesHistory(historyRes.data.data);
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Add product to cart
  const handleAddToCart = (product) => {
    const existingItem = cartItems.find(item => item.productId === product._id);

    if (existingItem) {
      // Check stock
      if (existingItem.quantity >= product.stock) {
        setError('Not enough stock available');
        return;
      }

      // Increase quantity
      setCartItems(cartItems.map(item =>
        item.productId === product._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      // Add new item to cart
      setCartItems([...cartItems, {
        productId: product._id,
        productName: product.name,
        price: product.price,
        gstPercentage: product.gstPercentage,
        stock: product.stock,
        quantity: 1
      }]);
    }
    setError('');
  };

  // Remove item from cart
  const handleRemoveFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.productId !== productId));
  };

  // Update quantity
  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }

    const item = cartItems.find(i => i.productId === productId);
    if (newQuantity > item.stock) {
      setError('Not enough stock available');
      return;
    }

    setCartItems(cartItems.map(item =>
      item.productId === productId
        ? { ...item, quantity: newQuantity }
        : item
    ));
    setError('');
  };

  // Calculate total
  const calculateTotals = () => {
    let subtotal = 0;
    let gstAmount = 0;

    cartItems.forEach(item => {
      const itemSubtotal = item.price * item.quantity;
      const itemGST = (itemSubtotal * item.gstPercentage) / 100;
      subtotal += itemSubtotal;
      gstAmount += itemGST;
    });

    return {
      subtotal,
      gstAmount,
      total: subtotal + gstAmount
    };
  };

  // Create sale
  const handleCreateSale = async () => {
    if (cartItems.length === 0) {
      setError('Cart is empty');
      return;
    }

    try {
      const saleData = {
        products: cartItems.map(item => ({
          productId: item.productId,
          quantity: item.quantity
        }))
      };

      await saleService.createSale(saleData);

      setSuccess('Sale created successfully!');
      setCartItems([]);
      setError('');

      // Refresh products
      const productsRes = await productService.getAllProducts();
      setProducts(productsRes.data.data);

      // Refresh sales history
      const historyRes = await saleService.getAllSales();
      setSalesHistory(historyRes.data.data);

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create sale');
    }
  };

  const totals = calculateTotals();

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="billing-container">
      <h1>Billing System</h1>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === 'billing' ? 'active' : ''}`}
          onClick={() => setActiveTab('billing')}
        >
          Create Invoice
        </button>
        <button
          className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          Sales History
        </button>
      </div>

      {activeTab === 'billing' && (
        <div className="billing-section">
          <div className="products-list">
            <h2>Available Products</h2>
            <div className="products-grid">
              {products.map(product => (
                <div key={product._id} className="product-card">
                  <div className="product-image">
                    <img 
                      src={product.image || 'https://via.placeholder.com/200?text=No+Image'} 
                      alt={product.name}
                      onError={(e) => e.target.src = 'https://via.placeholder.com/200?text=No+Image'}
                    />
                  </div>
                  <div className="product-details">
                    <h3>{product.name}</h3>
                    <p className="price">₹{product.price.toFixed(2)}</p>
                    <p className="gst">GST: {product.gstPercentage}%</p>
                    <p className="stock">
                      Stock: {product.stock}
                      {product.lowStockAlert && <span className="low-stock"> ⚠️</span>}
                    </p>
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                      className="btn btn-primary"
                    >
                      {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="cart-section">
            <h2>Cart</h2>
            {cartItems.length > 0 ? (
              <>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Qty</th>
                      <th>Subtotal</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map(item => {
                      const itemSubtotal = item.price * item.quantity;
                      return (
                        <tr key={item.productId}>
                          <td>{item.productName}</td>
                          <td>₹{item.price.toFixed(2)}</td>
                          <td>
                            <input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) =>
                                handleQuantityChange(item.productId, parseInt(e.target.value))
                              }
                              className="qty-input"
                            />
                          </td>
                          <td>₹{itemSubtotal.toFixed(2)}</td>
                          <td>
                            <button
                              onClick={() => handleRemoveFromCart(item.productId)}
                              className="btn btn-sm btn-danger"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                <div className="totals">
                  <div className="total-row">
                    <span>Subtotal:</span>
                    <span>₹{totals.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="total-row">
                    <span>GST:</span>
                    <span>₹{totals.gstAmount.toFixed(2)}</span>
                  </div>
                  <div className="total-row final">
                    <span>Total:</span>
                    <span>₹{totals.total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCreateSale}
                  className="btn btn-success btn-large"
                >
                  Create Invoice
                </button>
              </>
            ) : (
              <p className="empty-cart">Cart is empty. Add products to get started.</p>
            )}
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="history-section">
          <h2>Recent Sales</h2>
          {salesHistory.length > 0 ? (
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Sale ID</th>
                    <th>Created By</th>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Total Amount</th>
                    <th>GST</th>
                    <th>Final Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {salesHistory.slice(0, 10).map(sale => (
                    <tr key={sale._id}>
                      <td>{sale._id.slice(-8)}</td>
                      <td>{sale.createdBy?.name || 'Unknown User'}</td>
                      <td>{new Date(sale.saleDate).toLocaleDateString()}</td>
                      <td>{sale.products.length}</td>
                      <td>₹{sale.totalAmount.toFixed(2)}</td>
                      <td>₹{sale.totalGSTAmount.toFixed(2)}</td>
                      <td className="final-amount">₹{sale.finalAmount.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="empty-state">No sales recorded yet.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Billing;

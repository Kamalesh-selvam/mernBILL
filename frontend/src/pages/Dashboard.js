// Admin Dashboard
import React, { useEffect, useState } from 'react';
import { reportService } from '../services/api';
import '../styles/dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statsRes, lowStockRes] = await Promise.all([
          reportService.getOverallStats(),
          reportService.getLowStockProducts()
        ]);

        setStats(statsRes.data.data);
        setLowStockProducts(lowStockRes.data.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="dashboard-container">
      <h1>Admin Dashboard</h1>

      {error && <div className="error-message">{error}</div>}

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Sales</h3>
          <p className="stat-value">{stats?.totalSales || 0}</p>
        </div>

        <div className="stat-card">
          <h3>Total Revenue</h3>
          <p className="stat-value">₹{stats?.totalRevenue?.toFixed(2) || '0.00'}</p>
        </div>

        <div className="stat-card">
          <h3>Total GST</h3>
          <p className="stat-value">₹{stats?.totalGST?.toFixed(2) || '0.00'}</p>
        </div>

        <div className="stat-card">
          <h3>Average Order Value</h3>
          <p className="stat-value">₹{stats?.averageOrderValue?.toFixed(2) || '0.00'}</p>
        </div>
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <div className="alert-section">
          <h2>⚠️ Low Stock Alert</h2>
          <table className="table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Current Stock</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {lowStockProducts.map((product) => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td className="stock-warning">{product.stock}</td>
                  <td>₹{product.price.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

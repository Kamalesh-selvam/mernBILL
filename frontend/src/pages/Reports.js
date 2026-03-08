// Reports Page
import React, { useEffect, useState } from 'react';
import { reportService } from '../services/api';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import '../styles/reports.css';

const Reports = () => {
  const [stats, setStats] = useState(null);
  const [topProducts, setTopProducts] = useState([]);
  const [dailyReport, setDailyReport] = useState(null);
  const [monthlyReport, setMonthlyReport] = useState(null);
  const [rangeData, setRangeData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Fetch reports
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statsRes, productsRes, dailyRes, monthlyRes] = await Promise.all([
          reportService.getOverallStats(),
          reportService.getTopProducts(10),
          reportService.getDailyReport(),
          reportService.getMonthlyReport()
        ]);

        setStats(statsRes.data.data);
        setTopProducts(productsRes.data.data);
        setDailyReport(dailyRes.data.data);
        setMonthlyReport(monthlyRes.data.data);
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch reports');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Handle date range filter
  const handleDateRangeFilter = async () => {
    if (!startDate || !endDate) {
      setError('Please select both start and end dates');
      return;
    }

    try {
      const response = await reportService.getSalesByRange(startDate, endDate);
      setRangeData(response.data.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch data');
    }
  };

  // Format data for charts
  const topProductsData = topProducts.map(p => ({
    name: p.productName,
    quantity: p.totalQuantitySold,
    revenue: p.totalRevenue
  }));

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1'];

  if (loading) return <div className="loading">Loading reports...</div>;

  return (
    <div className="reports-container">
      <h1>📊 Reports & Analytics</h1>

      {error && <div className="error-message">{error}</div>}

      {/* Key Metrics */}
      {stats && (
        <div className="metrics-grid">
          <div className="metric-card">
            <h3>Total Sales</h3>
            <p className="metric-value">{stats.totalSales}</p>
          </div>
          <div className="metric-card">
            <h3>Total Revenue</h3>
            <p className="metric-value">₹{stats.totalRevenue.toFixed(2)}</p>
          </div>
          <div className="metric-card">
            <h3>Total GST Collected</h3>
            <p className="metric-value">₹{stats.totalGST.toFixed(2)}</p>
          </div>
          <div className="metric-card">
            <h3>Avg Order Value</h3>
            <p className="metric-value">₹{stats.averageOrderValue.toFixed(2)}</p>
          </div>
        </div>
      )}

      {/* Daily & Monthly Reports */}
      <div className="reports-grid">
        {dailyReport && (
          <div className="report-card">
            <h3>Today's Report</h3>
            <div className="report-content">
              <p><strong>Sales:</strong> {dailyReport.totalSales}</p>
              <p><strong>Revenue:</strong> ₹{dailyReport.totalRevenue.toFixed(2)}</p>
              <p><strong>GST:</strong> ₹{dailyReport.totalGST.toFixed(2)}</p>
            </div>
          </div>
        )}

        {monthlyReport && (
          <div className="report-card">
            <h3>This Month's Report</h3>
            <div className="report-content">
              <p><strong>Sales:</strong> {monthlyReport.totalSales}</p>
              <p><strong>Revenue:</strong> ₹{monthlyReport.totalRevenue.toFixed(2)}</p>
              <p><strong>GST:</strong> ₹{monthlyReport.totalGST.toFixed(2)}</p>
            </div>
          </div>
        )}
      </div>

      {/* Top Selling Products Chart */}
      {topProductsData.length > 0 && (
        <div className="chart-container">
          <h2>Top Selling Products</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topProductsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="quantity" fill="#8884d8" name="Quantity Sold" />
              <Bar yAxisId="right" dataKey="revenue" fill="#82ca9d" name="Revenue (₹)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Date Range Filter */}
      <div className="filter-section">
        <h2>Sales by Date Range</h2>
        <div className="filter-controls">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <span>to</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
          <button onClick={handleDateRangeFilter} className="btn btn-primary">
            Filter
          </button>
        </div>

        {rangeData.length > 0 && (
          <>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={rangeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="totalRevenue" stroke="#8884d8" name="Revenue (₹)" />
                <Line type="monotone" dataKey="totalGST" stroke="#82ca9d" name="GST (₹)" />
              </LineChart>
            </ResponsiveContainer>

            <div className="range-summary">
              <h3>Summary</h3>
              <table className="summary-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Sales Count</th>
                    <th>Revenue</th>
                    <th>GST</th>
                  </tr>
                </thead>
                <tbody>
                  {rangeData.map((data, idx) => (
                    <tr key={idx}>
                      <td>{data._id}</td>
                      <td>{data.totalSales}</td>
                      <td>₹{data.totalRevenue.toFixed(2)}</td>
                      <td>₹{data.totalGST.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Reports;

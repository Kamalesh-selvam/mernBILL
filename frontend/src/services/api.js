// API Service - Axios instance and helper functions
import axios from 'axios';

// Create axios instance with default base URL
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api'
});

// Add token to request headers
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Handle response errors
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth Service
export const authService = {
  signup: (data) => API.post('/auth/signup', data),
  login: (data) => API.post('/auth/login', data),
  getProfile: () => API.get('/auth/profile')
};

// Product Service
export const productService = {
  getAllProducts: () => API.get('/products'),
  getProductById: (id) => API.get(`/products/${id}`),
  createProduct: (data) => API.post('/products', data),
  updateProduct: (id, data) => API.put(`/products/${id}`, data),
  deleteProduct: (id) => API.delete(`/products/${id}`)
};

// Sale Service
export const saleService = {
  getAllSales: () => API.get('/sales'),
  getSaleById: (id) => API.get(`/sales/${id}`),
  createSale: (data) => API.post('/sales', data),
  deleteSale: (id) => API.delete(`/sales/${id}`)
};

// Reports Service
export const reportService = {
  getDailyReport: (date) => API.get('/reports/daily', { params: { date } }),
  getMonthlyReport: (month) => API.get('/reports/monthly', { params: { month } }),
  getOverallStats: () => API.get('/reports/overall-stats'),
  getTopProducts: (limit = 10) => API.get('/reports/top-products', { params: { limit } }),
  getSalesByRange: (startDate, endDate) =>
    API.get('/reports/sales-by-range', { params: { startDate, endDate } }),
  getLowStockProducts: () => API.get('/reports/low-stock')
};

export default API;

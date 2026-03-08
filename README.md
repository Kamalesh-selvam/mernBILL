# MERN Billing Application

A complete, production-ready billing and inventory management system built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

### 1. User Authentication & Role-Based Access Control
- **JWT-based Authentication**: Secure token-based authentication
- **bcryptjs Password Hashing**: Passwords are hashed with salted bcryptjs
- **Two Roles**: Admin and Staff
  - **Admin**: Full access to all features
  - **Staff**: Can only create sales records and view products/sales history
- **Protected Routes**: Frontend routes and backend APIs are protected with middleware

### 2. Product Management (Admin Only)
- Create, Read, Update, Delete products
- Product fields:
  - Product name
  - Price (₹)
  - GST percentage
  - Stock quantity
- **Low Stock Alerts**: Automatic warning when stock < 5 units
- Stock management on each sale

### 3. Billing & Sales Records
- Staff and Admin can create sales records
- Each sale stores:
  - Products sold with quantities
  - Individual item calculations
  - GST calculation per item
  - Total amount including GST
  - Sale date/timestamp
- Shopping cart functionality
- Real-time stock validation
- Sales history tracking

### 4. Reports & Analytics (Admin Only)
- **Daily Sales Report**: Today's revenue, sales count, GST
- **Monthly Sales Report**: Current month statistics
- **Overall Statistics**: Total revenue, average order value, total GST
- **Top Selling Products**: Most sold products with revenue breakdown
- **Sales by Date Range**: Filter and view sales between custom dates
- **Low Stock Products**: Alert for products with stock < 5
- **MongoDB Aggregation Pipelines**: Efficient data aggregation and analysis
- **Charts & Visualization**: Interactive charts using Recharts

## Tech Stack

### Backend
- **Node.js & Express.js**: RESTful API server
- **MongoDB & Mongoose**: Database and ODM
- **JWT (jsonwebtoken)**: Authentication tokens
- **bcryptjs**: Password hashing
- **CORS**: Cross-origin request handling
- **dotenv**: Environment variable management

### Frontend
- **React 18**: UI framework
- **React Router v6**: Client-side routing
- **Axios**: HTTP client with interceptors
- **Context API**: State management for authentication
- **Recharts**: Data visualization and charts
- **CSS3**: Responsive styling

## Project Structure

```
mern-billing-app/
├── backend/
│   ├── models/
│   │   └── index.js (User, Product, Sale schemas)
│   ├── controllers/
│   │   ├── authController.js (signup, login, profile)
│   │   ├── productController.js (CRUD operations)
│   │   ├── saleController.js (sales management)
│   │   └── reportController.js (reports and analytics)
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── saleRoutes.js
│   │   └── reportRoutes.js
│   ├── middleware/
│   │   └── auth.js (JWT verification, role-based authorization)
│   ├── server.js (main server file)
│   ├── .env (environment variables)
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Signup.js
    │   │   ├── Dashboard.js (Admin dashboard)
    │   │   ├── Products.js (Product management)
    │   │   ├── Billing.js (Sales and invoice creation)
    │   │   └── Reports.js (Analytics and charts)
    │   ├── components/
    │   │   ├── Navbar.js (Navigation)
    │   │   └── ProtectedRoute.js (Route protection)
    │   ├── context/
    │   │   └── AuthContext.js (Authentication state)
    │   ├── services/
    │   │   └── api.js (Axios instance and API calls)
    │   ├── styles/
    │   │   ├── global.css
    │   │   ├── navbar.css
    │   │   ├── auth.css
    │   │   ├── dashboard.css
    │   │   ├── products.css
    │   │   ├── billing.css
    │   │   └── reports.css
    │   ├── App.js (main app component)
    │   └── index.js (React entry point)
    ├── public/
    │   └── index.html
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file with the following variables**
   ```env
   MONGO_URI=mongodb://localhost:27017/mern-billing
   JWT_SECRET=your-secret-key-change-in-production
   PORT=5000
   NODE_ENV=development
   ```

4. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

5. **Run the backend server**
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (protected)

### Products (Protected Routes)
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Sales (Protected Routes)
- `GET /api/sales` - Get all sales
- `GET /api/sales/:id` - Get single sale
- `POST /api/sales` - Create sale (Staff & Admin)
- `DELETE /api/sales/:id` - Delete sale (Admin only)

### Reports (Admin Only - Protected Routes)
- `GET /api/reports/daily?date=YYYY-MM-DD` - Daily sales report
- `GET /api/reports/monthly?month=YYYY-MM` - Monthly sales report
- `GET /api/reports/overall-stats` - Overall statistics
- `GET /api/reports/top-products?limit=10` - Top selling products
- `GET /api/reports/sales-by-range?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD` - Sales by date range
- `GET /api/reports/low-stock` - Low stock products

## Sample API Responses

### Login Response
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "userId": "507f1f77bcf86cd799439011",
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "admin",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Create Sale Response
```json
{
  "success": true,
  "message": "Sale created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "products": [
      {
        "productId": "507f1f77bcf86cd799439013",
        "productName": "Laptop",
        "quantity": 1,
        "price": 50000,
        "gstPercentage": 18,
        "subtotal": 50000,
        "gstAmount": 9000,
        "total": 59000
      }
    ],
    "totalAmount": 50000,
    "totalGSTAmount": 9000,
    "finalAmount": 59000,
    "saleDate": "2025-02-17T10:30:00.000Z",
    "createdBy": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Staff Member"
    }
  }
}
```

### Overall Stats Response
```json
{
  "success": true,
  "data": {
    "totalSales": 150,
    "totalRevenue": 750000,
    "totalGST": 135000,
    "totalBeforeGST": 615385.59,
    "averageOrderValue": 5000
  }
}
```

## Key Features Explained

### JWT Authentication
- Passwords are hashed with bcryptjs (10 salt rounds) before storing in database
- JWT tokens expire after 7 days
- Tokens must be included in `Authorization: Bearer {token}` header
- Invalid or expired tokens return 401 error

### Role-Based Access Control
- **Admin Routes**: 
  - Product management (create, edit, delete)
  - Report generation
  - Sale deletion
  - Dashboard access
- **Staff Routes**:
  - Create sales
  - View products
  - View sales history

### MongoDB Aggregation Pipelines
Reports use MongoDB aggregation pipelines for efficient data processing:
- `$match`: Filter sales by date range
- `$group`: Aggregate totals and counts
- `$sort`: Order results
- `$unwind`: Deconstruct arrays for product-level aggregation

### Stock Management
- Stock is deducted automatically when a sale is created
- Stock is restored if a sale is deleted
- Low stock warnings trigger at < 5 units
- Cannot create sale if stock is insufficient

### GST Calculation
- Each product has configurable GST percentage (0-100%)
- GST is calculated per item: `(subtotal × gstPercentage) / 100`
- Total amount = subtotal + GST
- Displayed in all sales records and reports

## Demo Credentials

For testing purposes, you can use these credentials after signup:

**Admin User:**
- Email: `admin@example.com`
- Password: `password123`

**Staff User:**
- Email: `staff@example.com`
- Password: `password123`

## Security Features

1. **Password Security**
   - Passwords hashed with bcryptjs
   - Salt rounds: 10
   - Never returned in API responses

2. **JWT Tokens**
   - Secure signing with secret key
   - Token expiration (7 days)
   - Verified on every protected request

3. **Authorization**
   - Role-based middleware
   - Admin-only endpoints protected
   - Staff endpoints validated

4. **Input Validation**
   - Email format validation
   - Required field validation
   - Price and stock range validation

5. **CORS Protection**
   - Configured to accept only frontend origin
   - Credentials handling enabled

## Common Workflows

### Create a Sale (Staff/Admin)
1. Login to the application
2. Navigate to Billing section
3. Browse available products
4. Add products to cart with quantities
5. Review totals and GST calculation
6. Click "Create Invoice"

### View Reports (Admin)
1. Login as Admin
2. Navigate to Reports
3. View overall statistics
4. Check top selling products charts
5. Filter sales by date range
6. Monitor low stock alerts

### Manage Products (Admin)
1. Login as Admin
2. Navigate to Products
3. Click "Add Product"
4. Fill in product details
5. Monitor stock levels
6. Edit or delete as needed

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGO_URI in .env
- Verify connection string format

### JWT Token Errors
- Clear localStorage and login again
- Check if token is in Authorization header
- Verify JWT_SECRET matches between requests

### CORS Errors
- Ensure frontend URL matches CORS origin
- Check if proxy is configured in package.json
- Verify backend is running on correct port

### Port Already in Use
- Change PORT in .env
- Or kill process using the port:
  - Windows: `netstat -ano | findstr :5000`
  - Mac/Linux: `lsof -i :5000`

## Performance Optimizations

1. **MongoDB Indexing**: Indexes on frequently queried fields
2. **Aggregation Pipelines**: Efficient server-side data processing
3. **API Response Compression**: CORS and gzip-ready
4. **Frontend Optimization**: React lazy loading ready
5. **Token Caching**: LocalStorage for token persistence

## Future Enhancements

- [ ] PDF invoice generation
- [ ] Email notifications
- [ ] Payment gateway integration
- [ ] Inventory prediction using ML
- [ ] Multi-warehouse support
- [ ] Advanced filtering and search
- [ ] Batch product import/export
- [ ] Customer management
- [ ] Supplier management

## License

MIT License

## Support

For issues or questions, please create an issue in the repository.

---

**Built with ❤️ for production-ready billing systems**

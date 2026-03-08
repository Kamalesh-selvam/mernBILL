# Quick Reference Guide

## 🚀 Start in 5 Minutes

### Terminal 1: MongoDB
```bash
mongod
```

### Terminal 2: Backend
```bash
cd backend
npm install
npm run dev
# Runs on http://localhost:5000
```

### Terminal 3: Frontend
```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

### Test App
Navigate to http://localhost:3000 and login with:
- Email: `admin@example.com`
- Password: `password123`

---

## 📁 Important Paths

| Purpose | Path |
|---------|------|
| Backend Config | `backend/.env` |
| API Routes | `backend/routes/` |
| Database Models | `backend/models/index.js` |
| Frontend Pages | `frontend/src/pages/` |
| API Service | `frontend/src/services/api.js` |
| Styles | `frontend/src/styles/` |

---

## 🔌 API Endpoints Quick Reference

### Authentication
```
POST   /api/auth/signup
POST   /api/auth/login
GET    /api/auth/profile
```

### Products (Admin)
```
GET    /api/products
GET    /api/products/:id
POST   /api/products          (Admin)
PUT    /api/products/:id      (Admin)
DELETE /api/products/:id      (Admin)
```

### Sales (Staff & Admin)
```
GET    /api/sales
GET    /api/sales/:id
POST   /api/sales
DELETE /api/sales/:id         (Admin)
```

### Reports (Admin Only)
```
GET    /api/reports/daily
GET    /api/reports/monthly
GET    /api/reports/overall-stats
GET    /api/reports/top-products
GET    /api/reports/sales-by-range?startDate=&endDate=
GET    /api/reports/low-stock
```

---

## 🔑 Environment Variables

### Backend (.env)
```env
MONGO_URI=mongodb://localhost:27017/mern-billing
JWT_SECRET=billing-app-secret-key-change-in-production
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

---

## 📊 Database Collections

### Users
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "admin" | "staff",
  createdAt: Date,
  updatedAt: Date
}
```

### Products
```javascript
{
  _id: ObjectId,
  name: String,
  price: Number,
  gstPercentage: Number,
  stock: Number,
  createdBy: ObjectId (User),
  createdAt: Date,
  updatedAt: Date
}
```

### Sales
```javascript
{
  _id: ObjectId,
  products: [
    {
      productId: ObjectId,
      productName: String,
      quantity: Number,
      price: Number,
      gstPercentage: Number,
      subtotal: Number,
      gstAmount: Number,
      total: Number
    }
  ],
  totalAmount: Number,
  totalGSTAmount: Number,
  finalAmount: Number,
  createdBy: ObjectId (User),
  saleDate: Date,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🛡️ Authentication Flow

```
1. User submits credentials (email, password)
2. Backend validates and hashes password
3. JWT token generated (expires in 7 days)
4. Token stored in localStorage
5. Token sent with every API request
6. Backend verifies token
7. User data accessible from token payload
8. Invalid/expired token → redirect to login
```

---

## 🔄 API Request/Response Pattern

### Request
```javascript
Headers: {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer {token}'
}
Body: { /* data */ }
```

### Response (Success)
```javascript
{
  success: true,
  message: "Operation successful",
  data: { /* response data */ }
}
```

### Response (Error)
```javascript
{
  success: false,
  message: "Error description",
  error: { /* details */ } // Only in dev
}
```

---

## 🏗️ Architecture Layers

```
Frontend (React)
    ↓ (API calls via Axios)
Backend (Express)
    ↓ (Mongoose ODM)
Database (MongoDB)
```

---

## 🧪 Common Tasks

### Create a Sale
1. Get products from `/api/products`
2. Build sale object with product IDs and quantities
3. POST to `/api/sales`
4. Stock automatically deducts
5. GST calculated automatically

### View Daily Report
1. GET `/api/reports/daily?date=2025-02-17`
2. Returns total sales, revenue, GST

### Add New Product
1. POST `/api/products` (Admin only)
2. Provide: name, price, gstPercentage, stock
3. Product created and lowStockAlert set if stock < 5

### Generate Date Range Report
1. GET `/api/reports/sales-by-range`
2. Pass: `startDate=2025-02-01&endDate=2025-02-17`
3. Get daily breakdown for period

---

## 🐛 Debugging Checklist

| Issue | Check |
|-------|-------|
| Can't login | DB connected? User exists? Password correct? |
| API 401 error | Token in header? Token valid? Not expired? |
| API 403 error | User has required role? |
| Stock not deducting | Sale API returned success? DB updated? |
| Report shows 0 | Sales created? Correct date range? |
| Page blank | JWT token? localStorage data? Console errors? |
| CORS error | Backend CORS config? Port numbers? |

---

## 📈 Performance Tips

- **Database**: Add indexes to frequently queried fields
- **API**: Use aggregation pipelines for reports
- **Frontend**: Use React.memo() for expensive components
- **Bundle**: Code splitting with React.lazy()
- **Cache**: Store frequently accessed data

---

## 🚢 Deployment Checklist

Before going live:

- [ ] Change JWT_SECRET to strong random key
- [ ] Use MongoDB Atlas (not localhost)
- [ ] Set NODE_ENV=production
- [ ] Configure CORS for actual domain
- [ ] Add error logging service
- [ ] Set up database backups
- [ ] Enable HTTPS/SSL
- [ ] Configure rate limiting
- [ ] Set up monitoring
- [ ] Test all workflows
- [ ] Document deployment steps

---

## 📚 Documentation Map

| Document | Content |
|----------|---------|
| README.md | Overview, quick start, features |
| SETUP_GUIDE.md | Installation, troubleshooting, configs |
| API_DOCUMENTATION.md | All endpoints with examples |
| DATABASE_SCHEMA.md | Data models, relationships, queries |
| PROJECT_SUMMARY.md | Architecture, implementation details |
| FILE_INVENTORY.md | List of all files created |
| QUICK_REFERENCE.md | **This file** |

---

## 🎯 Common Workflows

### Admin Workflow
1. Login as admin
2. Add products (set price, GST, stock)
3. View dashboard (statistics)
4. Create sales (act as cashier)
5. Check reports (trends, top products)
6. Manage inventory (low stock alerts)

### Staff Workflow
1. Login as staff
2. Create sales (add items, calculate total)
3. View sales history
4. See available products

### Customer (if added)
1. View products
2. Place order
3. View invoice

---

## 💡 Tips & Tricks

**Faster Testing:**
- Use Postman for API testing
- Store token as variable in Postman
- Create collection for all endpoints

**Development:**
- Use browser DevTools (F12)
- Check Network tab for API calls
- Monitor Application → Local Storage for tokens

**Debugging:**
- Set NODE_ENV=development for detailed errors
- Use `console.log()` strategically
- Check MongoDB directly: `mongosh`, `db.sales.find()`

**Performance:**
- Use Mongoose indexes
- Aggregate instead of processing in code
- Cache frequently used data

---

## ⚡ Quick Commands

```bash
# Backend
cd backend
npm install          # Install packages
npm run dev          # Start with nodemon
npm start            # Start normally

# Frontend
cd frontend
npm install          # Install packages
npm start            # Dev server
npm run build        # Production build

# Database
mongosh              # Connect to MongoDB
db.stats()           # Database statistics
db.users.find()      # Find all users
db.sales.drop()      # Delete collection
```

---

## 🔐 Security Reminders

- ✅ Passwords hashed with bcryptjs
- ✅ JWTs for stateless auth
- ✅ CORS configured
- ✅ Input validation
- ✅ Role-based access control
- ⚠️ TODO: Add rate limiting
- ⚠️ TODO: Add request logging
- ⚠️ TODO: Add data encryption for sensitive fields

---

## 📞 Need Help?

1. Check SETUP_GUIDE.md for common issues
2. Read code comments in relevant file
3. Check API_DOCUMENTATION.md for endpoint details
4. Review DATABASE_SCHEMA.md for data structure
5. Search error message in Google
6. Check MongoDB/Express/React official docs

---

**Happy coding! 🎉**

Last updated: Feb 17, 2025

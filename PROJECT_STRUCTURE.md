# MERN Billing Application - Complete Project Structure

## Directory Tree

```
mern-billing-app/
│
├── 📋 README.md                              # Main documentation
├── 📋 SETUP_GUIDE.md                         # Installation & troubleshooting
├── 📋 API_DOCUMENTATION.md                   # Complete API reference
├── 📋 DATABASE_SCHEMA.md                     # Database design & models
├── 📋 PROJECT_SUMMARY.md                     # Architecture overview
├── 📋 FILE_INVENTORY.md                      # List of all files
├── 📋 QUICK_REFERENCE.md                     # Quick lookup guide
│
├── 📁 backend/                               # Node.js + Express Server
│   │
│   ├── 📋 package.json                       # Dependencies & scripts
│   ├── 📋 server.js                          # Express app setup
│   ├── 📋 .env                               # Environment variables
│   ├── 📋 .env.example                       # Environment template
│   ├── 📋 .gitignore                         # Git ignore rules
│   │
│   ├── 📁 models/                            # Database Schemas
│   │   └── 📋 index.js
│   │       ├── User Schema
│   │       │   └── Fields: name, email, password, role, timestamps
│   │       ├── Product Schema
│   │       │   └── Fields: name, price, gstPercentage, stock, createdBy, timestamps
│   │       └── Sale Schema
│   │           └── Fields: products[], amounts, GST, createdBy, saleDate, timestamps
│   │
│   ├── 📁 controllers/                       # Business Logic
│   │   ├── 📋 authController.js
│   │   │   ├── signup()     - User registration with validation
│   │   │   ├── login()      - Authentication with JWT
│   │   │   └── getProfile() - Get user information
│   │   │
│   │   ├── 📋 productController.js
│   │   │   ├── createProduct()    - Add product (Admin)
│   │   │   ├── getAllProducts()   - List with low stock alerts
│   │   │   ├── getProductById()   - Get single product
│   │   │   ├── updateProduct()    - Edit product (Admin)
│   │   │   └── deleteProduct()    - Remove product (Admin)
│   │   │
│   │   ├── 📋 saleController.js
│   │   │   ├── createSale()    - Create sale with GST calculation
│   │   │   ├── getAllSales()   - List all sales
│   │   │   ├── getSaleById()   - Get specific sale
│   │   │   └── deleteSale()    - Delete sale with stock restoration
│   │   │
│   │   └── 📋 reportController.js
│   │       ├── getDailySalesReport()      - Today's stats
│   │       ├── getMonthlySalesReport()    - Month stats
│   │       ├── getOverallStats()          - Total revenue & metrics
│   │       ├── getTopSellingProducts()    - Top 10 products
│   │       ├── getSalesByDateRange()      - Custom period analysis
│   │       └── getLowStockProducts()      - Inventory alerts
│   │
│   ├── 📁 routes/                           # API Endpoints
│   │   ├── 📋 authRoutes.js
│   │   │   ├── POST   /auth/signup
│   │   │   ├── POST   /auth/login
│   │   │   └── GET    /auth/profile
│   │   │
│   │   ├── 📋 productRoutes.js
│   │   │   ├── GET    /products
│   │   │   ├── GET    /products/:id
│   │   │   ├── POST   /products          (Admin)
│   │   │   ├── PUT    /products/:id      (Admin)
│   │   │   └── DELETE /products/:id      (Admin)
│   │   │
│   │   ├── 📋 saleRoutes.js
│   │   │   ├── GET    /sales
│   │   │   ├── GET    /sales/:id
│   │   │   ├── POST   /sales             (Staff & Admin)
│   │   │   └── DELETE /sales/:id         (Admin)
│   │   │
│   │   └── 📋 reportRoutes.js
│   │       ├── GET    /reports/daily
│   │       ├── GET    /reports/monthly
│   │       ├── GET    /reports/overall-stats
│   │       ├── GET    /reports/top-products
│   │       ├── GET    /reports/sales-by-range
│   │       └── GET    /reports/low-stock
│   │
│   └── 📁 middleware/                       # Authentication & Authorization
│       └── 📋 auth.js
│           ├── authMiddleware()         - JWT verification
│           ├── adminMiddleware()        - Admin role check
│           └── staffOrAdminMiddleware() - Staff/Admin validation
│
└── 📁 frontend/                              # React Application
    │
    ├── 📋 package.json                      # Dependencies & scripts
    ├── 📋 .gitignore                        # Git ignore rules
    │
    ├── 📁 public/                           # Static Assets
    │   └── 📋 index.html                    # HTML entry point
    │
    └── 📁 src/                              # React Source Code
        │
        ├── 📋 App.js                        # Main app component
        │   └── Routes
        │       ├── /login          → Login page
        │       ├── /signup         → Signup page
        │       ├── /dashboard      → Dashboard (Admin)
        │       ├── /products       → Product management (Admin)
        │       ├── /billing        → Sales & invoices (Staff & Admin)
        │       └── /reports        → Analytics (Admin)
        │
        ├── 📋 index.js                      # React DOM render
        │
        ├── 📁 pages/                        # Page Components
        │   ├── 📋 Login.js
        │   │   └── Email/password form, error handling, demo credentials
        │   │
        │   ├── 📋 Signup.js
        │   │   └── Registration form with validation
        │   │
        │   ├── 📋 Dashboard.js
        │   │   └── KPI cards, low stock alerts, statistics
        │   │
        │   ├── 📋 Products.js
        │   │   └── Add/edit/delete products, stock management, low stock warnings
        │   │
        │   ├── 📋 Billing.js
        │   │   └── Shopping cart, product selection, sale creation, sales history
        │   │
        │   └── 📋 Reports.js
        │       └── Metrics, charts (bar, line), date range filtering, data tables
        │
        ├── 📁 components/                   # Reusable Components
        │   ├── 📋 Navbar.js
        │   │   └── Navigation, user info, logout
        │   │
        │   └── 📋 ProtectedRoute.js
        │       └── Route authorization check
        │
        ├── 📁 context/                      # State Management
        │   └── 📋 AuthContext.js
        │       └── Authentication state, login, logout, role checks
        │
        ├── 📁 services/                     # API Integration
        │   └── 📋 api.js
        │       ├── authService
        │       │   ├── signup()
        │       │   ├── login()
        │       │   └── getProfile()
        │       │
        │       ├── productService
        │       │   ├── getAllProducts()
        │       │   ├── getProductById()
        │       │   ├── createProduct()
        │       │   ├── updateProduct()
        │       │   └── deleteProduct()
        │       │
        │       ├── saleService
        │       │   ├── getAllSales()
        │       │   ├── getSaleById()
        │       │   ├── createSale()
        │       │   └── deleteSale()
        │       │
        │       └── reportService
        │           ├── getDailyReport()
        │           ├── getMonthlyReport()
        │           ├── getOverallStats()
        │           ├── getTopProducts()
        │           ├── getSalesByRange()
        │           └── getLowStockProducts()
        │
        └── 📁 styles/                       # CSS Stylesheets
            ├── 📋 global.css                # Global styles, buttons, common elements
            ├── 📋 navbar.css                # Navigation styling
            ├── 📋 auth.css                  # Login/signup pages
            ├── 📋 dashboard.css             # Dashboard layout
            ├── 📋 products.css              # Products page styling
            ├── 📋 billing.css               # Billing page layout
            └── 📋 reports.css               # Reports & charts styling


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                            DATA FLOW DIAGRAMS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. AUTHENTICATION FLOW
━━━━━━━━━━━━━━━━━━━━

   User Input
        ↓
   Login/Signup Form
        ↓
   authService (api.js)
        ↓
   Backend Auth Controller
        ↓
   Password Validation/Hashing
        ↓
   JWT Token Generation
        ↓
   Return token + user data
        ↓
   AuthContext stores token & user
        ↓
   localStorage saves data
        ↓
   Redirect to Dashboard/Home


2. PRODUCT MANAGEMENT FLOW
━━━━━━━━━━━━━━━━━━━━━━━━

   Admin Input
        ↓
   Products Page Form
        ↓
   productService.createProduct()
        ↓
   Backend Product Controller
        ↓
   MongoDB: Save Product
        ↓
   Return success + product data
        ↓
   Update UI with new product
        ↓
   Display in product list


3. SALES/BILLING FLOW
━━━━━━━━━━━━━━━━━━━

   Staff selects products
        ↓
   Add to cart with quantities
        ↓
   Frontend calculates:
   - Item subtotal
   - GST per item
   - Item total
   - Cart total
        ↓
   Create Sale form
        ↓
   saleService.createSale()
        ↓
   Backend Sale Controller:
   - Validate stock for each product
   - Deduct stock
   - Calculate GST
   - Create sale record
        ↓
   MongoDB: Save Sale
        ↓
   Return success
        ↓
   Clear cart, show success message
        ↓
   Update sales history


4. REPORTS FLOW
━━━━━━━━━━━━

   Admin selects report type
        ↓
   reportService.getReport()
        ↓
   Backend Report Controller
        ↓
   MongoDB Aggregation Pipeline:
   - $match  (filter by date)
   - $group  (aggregate values)
   - $sort   (order results)
        ↓
   Return aggregated data
        ↓
   Frontend renders:
   - Metric cards (KPIs)
   - Charts (Bar, Line)
   - Data tables
        ↓
   Admin views insights


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                        ROLE-BASED ACCESS MATRIX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Feature                 | Admin | Staff
────────────────────────┼───────┼──────
Login/Signup            |  ✅  |  ✅
View Products           |  ✅  |  ✅
Add Product             |  ✅  |  ❌
Edit Product            |  ✅  |  ❌
Delete Product          |  ✅  |  ❌
View Dashboard          |  ✅  |  ❌
Create Sale             |  ✅  |  ✅
View Sales              |  ✅  |  ✅
Delete Sale             |  ✅  |  ❌
View Reports            |  ✅  |  ❌
View Daily Report       |  ✅  |  ❌
View Monthly Report     |  ✅  |  ❌
View Top Products       |  ✅  |  ❌
View Sales by Range     |  ✅  |  ❌
View Low Stock Alert    |  ✅  |  ❌


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                      DATABASE RELATIONSHIPS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   ┌──────────────┐
   │    Users     │
   ├──────────────┤
   │ _id (PK)     │
   │ name         │
   │ email (UQ)   │
   │ password     │
   │ role         │
   └──────────────┘
          ↓ (1:N)
          │
    ┌─────┴─────┐
    ↓           ↓
┌─────────┐   ┌───────┐
│Products │   │ Sales │
├─────────┤   ├───────┤
│ _id     │   │ _id   │
│ name    │   │ prod[]│
│ price   │   │ total │
│ gst     │   │ gst   │
│ stock   │   │ final │
│ by(FK)  │   │ by(FK)│
└─────────┘   └───────┘


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                         API RESPONSE PATTERNS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SUCCESS RESPONSE (2xx)
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}

ERROR RESPONSE (4xx/5xx)
{
  "success": false,
  "message": "Error description",
  "error": { /* error details */ }
}


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                          DEPLOYMENT TARGETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Frontend           Backend         Database
├── Vercel         ├── Heroku       ├── MongoDB Atlas
├── Netlify        ├── Railway      ├── AWS RDS
├── AWS S3+CF      ├── Render       ├── Azure Cosmos
└── Azure Static   ├── DigitalOcean └── MongoDB Cloud
                   └── AWS EC2

```

---

## File Statistics

| Category | Files | LOC |
|----------|-------|-----|
| Backend Code | 15 | 1,130 |
| Frontend Code | 17 | 2,730 |
| Styling | 7 | 700 |
| Documentation | 7 | 2,500+ |
| **Total** | **46** | **7,000+** |

---

## Setup at a Glance

```
1. Install Node.js & MongoDB

2. Backend:
   cd backend → npm install → npm run dev

3. Frontend:
   cd frontend → npm install → npm start

4. Access:
   Frontend: http://localhost:3000
   Backend:  http://localhost:5000
   MongoDB:  localhost:27017
```

---

**Complete, production-ready MERN application with all features implemented!**
